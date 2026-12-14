"""Remove the Gemini sparkle (bottom right, centred 66 px in from each edge) from generated photos.

    python3 scripts/remove-gemini-mark.py <folder of PNGs> <output folder>

Reverses the semi-transparent white blend using a measured alpha map (gemini-alpha.npy),
inpaints the thin outline that is left, and falls back to cloning nearby texture where a
trace remains. FORCE lists photos that always use the clone. Writes _corners.png to check.
Needs opencv-python-headless."""
import glob, os, sys, numpy as np, cv2
from PIL import Image
al=np.load(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'gemini-alpha.npy')); R=al.shape[0]//2
GAIN=0.975
core=(al>0.12).astype('uint8')
k=np.ones((3,3),'uint8')
ring=(cv2.dilate(core,k,iterations=2)-cv2.erode(core,k,iterations=1))>0
rng=np.random.default_rng(7)
FORCE={'4','16','31','45','48'}
NAME_FORCE=lambda f: os.path.basename(f).split('-')[0] in FORCE
out=sys.argv[2]; os.makedirs(out, exist_ok=True); sheet=[]
for f in sorted(glob.glob(os.path.join(sys.argv[1], '*.png')), key=lambda s:int(os.path.basename(s).split('-')[0])):
    im=np.asarray(Image.open(f).convert('RGB'),float); h,w,_=im.shape
    cx,cy=w-66,h-66
    p=im[cy-R:cy+R, cx-R:cx+R].copy()
    a=(al*GAIN)[...,None]
    o=np.clip((p-a*255)/(1-a),0,255)
    # inpaint the thin outline the inverse blend leaves, then add back grain
    o8=o.round().astype('uint8')
    fixed=cv2.inpaint(o8, ring.astype('uint8'), 3, cv2.INPAINT_TELEA).astype(float)
    outside=~cv2.dilate(core,k,iterations=4).astype(bool)
    hp=p - cv2.GaussianBlur(p,(0,0),2)
    sd=hp[outside].std(axis=0)
    g=rng.normal(0,1,ring.sum())*min(float(sd.mean()),5)
    fixed[ring]+=g[:,None]
    # residual check: if the sparkle area still differs from its surroundings, inpaint it whole
    L=fixed.mean(2); near=(cv2.dilate(core,k,iterations=6)>0)&outside
    resid=abs(L[core>0].mean()-L[near].mean())
    base=abs(p.mean(2)[near].mean()-p.mean(2)[outside&~near].mean()) if (outside&~near).any() else 0
    if resid>max(6,base+4) or NAME_FORCE(f):
        # clone a matching patch of the same photo from nearby (keeps real texture), feathered in
        big=cv2.dilate(core,k,iterations=3).astype(float)
        feather=cv2.GaussianBlur(big,(0,0),2.5); feather=np.clip(feather*1.6,0,1)[...,None]
        best=None
        for dx in range(-110,111,10):
            for dy in range(-110,30,10):
                if abs(dx)<45 and abs(dy)<45: continue
                x0,y0=cx-R+dx,cy-R+dy
                if x0<0 or y0<0 or x0+2*R>w or y0+2*R>h: continue
                q=im[y0:y0+2*R,x0:x0+2*R]
                ringm=(big>0)&~(core>0)|((feather[...,0]>0)&(big==0))
                d=((q-p)**2)[outside].mean()
                if best is None or d<best[0]: best=(d,q.copy())
        fixed=p*(1-feather)+best[1]*feather
        print('cloned', os.path.basename(f)[:30], round(resid,1))
    im[cy-R:cy+R, cx-R:cx+R]=np.clip(fixed,0,255)
    img=Image.fromarray(im.round().astype('uint8'))
    img.save(os.path.join(out, os.path.basename(f)))
    sheet.append(img.crop((w-110,h-110,w-22,h-22)).resize((195,195),Image.NEAREST))
S=Image.new('RGB',(195*10,195*5))
for i,c in enumerate(sheet): S.paste(c,((i%10)*195,(i//10)*195))
S.save(os.path.join(out, '_corners.png'))
