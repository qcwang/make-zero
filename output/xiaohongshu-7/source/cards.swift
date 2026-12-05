import AppKit
let root = "/Users/wangqingchen/Documents/make-zero/output/xiaohongshu-7"
let cards:[[String]] = [
["三句话，开始归零", "上下左右移动数字", "碰到数字，取两数的绝对差", "相同数字相遇，一起归零", "清空全部数字，就过关"],
["先想顺序，再动手", "不是看到同数就必须消", "先看看：剩下的数字怎么会合？", "空格也能用来搬运数字", "这是思路练习，不是拼手速"],
["不打开游戏，也能试一题", "教学示意 · 不是正式关卡截图", "一行相邻三格：  2  |  3  |  5", "每步只能走到左右相邻格", "你会先把哪个数移向哪个数？"],
["卡关，可以换条路", "提示：查看下一步建议", "撤销：回到上一步", "两者免费，且不扣星", "不必每次都从头再来"],
["磁铁的特别规则", "只有两个同数磁铁可以远程配对", "依次点选，不用拖到一起", "普通数字不能这样隔空消除", "相隔再远，也先认准数字与属性"],
["冰晶关卡，换个方向想", "冰里的数字不能移动", "把相邻普通数字送过去相减", "相减后有余数，仍然冻结", "同数相遇，才会一起归零"],
["从小棋盘，慢慢进阶", "从 2×2 开始", "逐步扩展至 6×6", "200 关，依次解锁", "数字之外，还有不同机关"]
]
let ends:[[String]] = [
["一个减法例子", "相邻的 5 移向 3", "目标格留下 2，起点变空", "相邻的 2 再相遇，一起归零", "画面为规则示意，非关卡承诺"],
["动手前，问自己三句", "这一步会留下什么数？", "结果会留在哪个格？", "下一步还能走到哪里？", "评论区说说你的思考顺序"],
["这道示意题的解法", "初始： [2] [3] [5]", "5 向左 → [2] [2] [空]", "左侧 2 向右 → 全部归零", "答案两步；想对了吗？"],
["给卡住的自己一点空间", "先撤一步，再看另一种顺序", "必要时用提示找回方向", "通关之后，还能重玩少走几步", "你更爱自己想，还是先看提示？"],
["玩到这里，规则变了一点", "第 31 关引入磁铁数字", "先完成关内教学，再试新解法", "后面还会遇到传送等机关", "你喜欢数字运算，还是机关解谜？"],
["相减后，冰还在吗？", "普通 5 移向相邻的冰 3", "目标留下冰 2，仍不能移动", "再把相邻普通 2 送来归零", "以上为机关规则示意"],
["今天先解开一小局", "不用给自己定通关期限", "有空时，试试不同的移动顺序", "欢迎回来分享你的卡关思路", "下一步，亲手试试"]
]
func color(_ r:CGFloat,_ g:CGFloat,_ b:CGFloat)->NSColor {NSColor(srgbRed:r,green:g,blue:b,alpha:1)}
let ink=color(0.13,0.14,0.14), red=color(0.75,0.18,0.12)
func text(_ s:String,_ y:CGFloat,_ size:CGFloat,_ c:NSColor,_ bold:Bool=false){let p=NSMutableParagraphStyle();p.lineSpacing=15
 let font=NSFont(name:bold ? "PingFangSC-Semibold":"PingFangSC-Regular",size:size) ?? NSFont.systemFont(ofSize:size)
 NSGraphicsContext.saveGraphicsState(); let tc=NSGraphicsContext.current!.cgContext; tc.translateBy(x:0,y:2*y+150); tc.scaleBy(x:1,y:-1); (s as NSString).draw(in:NSRect(x:86,y:y,width:908,height:150),withAttributes:[.font:font,.foregroundColor:c,.paragraphStyle:p]); NSGraphicsContext.restoreGraphicsState()}
for i in 0..<7 {for j in 0..<2 {
 let a=j==0 ? cards[i]:ends[i]
 let rep=NSBitmapImageRep(bitmapDataPlanes:nil,pixelsWide:1080,pixelsHigh:1440,bitsPerSample:8,samplesPerPixel:4,hasAlpha:true,isPlanar:false,colorSpaceName:.deviceRGB,bytesPerRow:0,bitsPerPixel:0)!
 NSGraphicsContext.saveGraphicsState();NSGraphicsContext.current=NSGraphicsContext(bitmapImageRep:rep)
 let ctx=NSGraphicsContext.current!.cgContext;ctx.translateBy(x:0,y:1440);ctx.scaleBy(x:1,y:-1)
 color(0.97,0.95,0.89).setFill();NSRect(x:0,y:0,width:1080,height:1440).fill()
 red.setFill();NSRect(x:70,y:74,width:12,height:52).fill()
 text("数字归零挑战   /   第 \(i+1) 期",78,28,ink)
 text(a[0],205,58,red,true)
 for k in 1..<a.count {let y=CGFloat(360+(k-1)*155);color(0.97,0.80,0.29).setFill();NSRect(x:86,y:y+68,width:70,height:9).fill();text(a[k],y,36,ink)}
 ink.setFill();NSRect(x:86,y:1112,width:908,height:2).fill()
 text("想亲手试试？",1160,31,ink)
 text("绿泡泡搜「数字归零挑战」",1230,44,red,true)
 NSGraphicsContext.restoreGraphicsState()
 try! rep.representation(using:.png,properties:[:])!.write(to:URL(fileURLWithPath:root+"/images/\(String(format:"%02d",i+1))-0\(j+2).png"))
}}
