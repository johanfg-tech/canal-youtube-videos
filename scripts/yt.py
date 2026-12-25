import os, sys, json, urllib.request, urllib.parse
def token():
    d=urllib.parse.urlencode({'client_id':os.environ['YOUTUBE_CLIENT_ID'],'client_secret':os.environ['YOUTUBE_CLIENT_SECRET'],'refresh_token':os.environ['YOUTUBE_REFRESH_TOKEN'],'grant_type':'refresh_token'}).encode()
    return json.load(urllib.request.urlopen('https://oauth2.googleapis.com/token',d))['access_token']
T=token()
def api(url, data=None, method=None, headers=None, raw=False):
    h={'Authorization':'Bearer '+T}; h.update(headers or {})
    r=urllib.request.Request(url,data=data,method=method,headers=h)
    resp=urllib.request.urlopen(r)
    return resp if raw else json.load(resp)
if __name__=='__main__' and sys.argv[1]=='list':
    ch=api('https://www.googleapis.com/youtube/v3/channels?part=contentDetails,snippet&mine=true')['items'][0]
    up=ch['contentDetails']['relatedPlaylists']['uploads']
    pl=api(f'https://www.googleapis.com/youtube/v3/playlistItems?part=snippet&maxResults=25&playlistId={up}')
    ids=','.join(i['snippet']['resourceId']['videoId'] for i in pl['items'])
    v=api(f'https://www.googleapis.com/youtube/v3/videos?part=snippet,status&id={ids}')
    for x in v['items']: print(x['id'], x['status'].get('privacyStatus'), x['status'].get('publishAt',''), x['snippet']['publishedAt'][:16], x['snippet']['title'][:70])
