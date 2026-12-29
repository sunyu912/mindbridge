"""Subset Alibaba PuHuiTi 2.0 to the characters the site uses. Re-run after adding content:
   python3 subset_font.py   (needs fontTools + brotli; reads the fonts from ~/Library/Fonts)"""
import glob, os, sys
from fontTools import subset
from fontTools.ttLib import TTFont
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/'
chars=set()
for pat in ('*.html','js/*.js','data/*.js','data/*.md','api/*.js'):
    for f in glob.glob(R+pat):
        chars|=set(open(f,encoding='utf-8',errors='ignore').read())
chars|=set('0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ，。、；：？！“”‘’（）《》〈〉【】—…·￥％ ')
cjk=''.join(sorted(c for c in chars if ord(c)>=0x2000 or c.isprintable() and ord(c)<0x250))
src=os.path.expanduser('~/Library/Fonts/AlibabaPuHuiTi-2-%s.otf')
for name,w in (('55-Regular',400),('65-Medium',500),('85-Bold',700)):
    opt=subset.Options(); opt.flavor='woff2'; opt.layout_features=['*']; opt.name_IDs=[1,2,4,6,13,14]; opt.notdef_outline=True; opt.desubroutinize=True
    font=subset.load_font(src%name,opt); have=set(font.getBestCmap().keys())
    s=subset.Subsetter(opt); s.populate(text=cjk); s.subset(font)
    out=R+'assets/fonts/puhuiti-%d.woff2'%w; subset.save_font(font,out,opt)
    miss=[c for c in cjk if ord(c) not in have and ord(c)>0x3000]
    print(name, os.path.getsize(out)//1024,'KB  chars',len(cjk),' missing CJK',len(miss),''.join(miss[:40]))
