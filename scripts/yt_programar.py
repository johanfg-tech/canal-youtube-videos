import sys, os, json, re, glob
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))); from yt import api
D='/mnt/project-files/estudio/fin-dic'
REG=D+'/youtube-programadas.json'
reg=json.load(open(REG)) if os.path.exists(REG) else {}
def parse(arch):
    for f in glob.glob(D+'/TEXTOS-*.txt'):
        txt=open(f).read()
        for blk in txt.split('=== ')[1:]:
            if arch in blk:
                t=re.search(r'TÍTULO[^\n]*\n(.+)',blk).group(1).strip()
                d=re.search(r'DESCRIPCIÓN:\n(.*?)\n\n',blk,re.S).group(1).strip()
                return t,d
    raise SystemExit('sin textos '+arch)
def subir(arch, publishAt):
    if arch in reg: print('ya', arch, reg[arch]['id']); return
    t,d=parse(arch)
    tags=[w[1:] for w in re.findall(r'#\w+',d)]
    meta={'snippet':{'title':t[:100],'description':d,'tags':tags,'categoryId':'27','defaultLanguage':'es','defaultAudioLanguage':'es'},
          'status':{'privacyStatus':'private','publishAt':publishAt,'selfDeclaredMadeForKids':False}}
    path=f'{D}/{arch}.mp4'; size=os.path.getsize(path)
    r=api('https://www.googleapis.com/upload/youtube/v3/videos?uploadType=resumable&part=snippet,status',data=json.dumps(meta).encode(),method='POST',
          headers={'Content-Type':'application/json; charset=UTF-8','X-Upload-Content-Type':'video/mp4','X-Upload-Content-Length':str(size)},raw=True)
    loc=r.headers['Location']
    v=api(loc,data=open(path,'rb').read(),method='PUT',headers={'Content-Type':'video/mp4'})
    vid=v['id']; mini=False
    p=f'{D}/{arch}_portada.png'
    if os.path.exists(p):
        import subprocess; j='/tmp/yt/thumb.jpg'
        subprocess.run(['ffmpeg','-loglevel','error','-y','-i',p,'-q:v','3',j],check=True)
        try: api(f'https://www.googleapis.com/upload/youtube/v3/thumbnails/set?videoId={vid}',data=open(j,'rb').read(),method='POST',headers={'Content-Type':'image/jpeg'}); mini=True
        except Exception as e: print('thumb err',e)
    reg[arch]={'id':vid,'url':'https://youtu.be/'+vid,'publishAt':publishAt,'titulo':t,'miniatura':mini}
    json.dump(reg,open(REG,'w'),ensure_ascii=False,indent=1)
    print('ok',arch,vid,publishAt,mini)
if __name__=='__main__':
    for a in sys.argv[1:]:
        arch,pa=a.split('@'); subir(arch,pa)
