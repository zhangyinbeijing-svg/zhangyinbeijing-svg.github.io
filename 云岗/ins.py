import io
p="云冈石窟导览.html"; s=io.open(p,encoding="utf-8").read()
marker="/* ===================== 工具 ===================== */"
extra=io.open("_extra.js",encoding="utf-8").read()
assert s.count(marker)==1
s=s.replace(marker, extra+"\n"+marker)
io.open(p,"w",encoding="utf-8",newline="\n").write(s)
print("inserted", len(extra))
