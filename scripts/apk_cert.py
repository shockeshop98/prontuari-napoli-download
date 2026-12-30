import struct,hashlib,sys
def u32(b,p): return struct.unpack_from('<I',b,p)[0]
def u64(b,p): return struct.unpack_from('<Q',b,p)[0]
def lp(b,p):
 n=u32(b,p);end=p+4+n
 if end>len(b):raise ValueError('bad length')
 return b[p+4:end],end
def certs(data):
 e=data.rfind(b'PK\x05\x06',max(0,len(data)-65557))
 if e<0:raise ValueError('EOCD')
 cd=u32(data,e+16)
 if data[cd-16:cd]!=b'APK Sig Block 42':raise ValueError('no APK signing block')
 size=u64(data,cd-24);start=cd-size-8
 if u64(data,start)!=size:raise ValueError('bad block size')
 pos=start+8;end=cd-24;found=set()
 while pos<end:
  n=u64(data,pos);pos+=8
  if n<4 or pos+n>end:raise ValueError('bad pair')
  ident=u32(data,pos);val=data[pos+4:pos+n];pos+=n
  if ident not in (0x7109871a,0xf05368c0,0x1b93ad61):continue
  signers,_=lp(val,0);sp=0
  while sp<len(signers):
   signer,sp=lp(signers,sp);signed,_=lp(signer,0)
   dig,dp=lp(signed,0);cs,cp=lp(signed,dp);cert,_=lp(cs,0)
   found.add(hashlib.sha256(cert).hexdigest())
 if not found:raise ValueError('no v2/v3 certificate')
 return sorted(found)
if __name__=='__main__':print(certs(open(sys.argv[1],'rb').read()))
