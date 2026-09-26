from pathlib import Path
import json, math, zipfile
from reportlab.pdfgen import canvas
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.lib.colors import HexColor, Color, white
from reportlab.platypus import Paragraph
from reportlab.lib.styles import ParagraphStyle
from PIL import Image,ImageDraw,ImageFont
from pypdf import PdfReader
from reportlab.lib.utils import ImageReader
from io import BytesIO

ROOT=Path(__file__).resolve().parents[1]; UI=ROOT.parent/'docs/output/ui'; OUT=ROOT.parent/'docs/output/pdf'
data=json.loads((UI/'elements.json').read_text())
pdfmetrics.registerFont(TTFont('CN','/System/Library/Fonts/Supplemental/Arial Unicode.ttf'))
W,H=1180,840
BG='#F7FBFF'; INK='#193D76'; MUTED='#607BA3'; LINE='#D9E6F3';ACCENT='#476CC3'
file=OUT/'《归零》产品界面设计与交互规则.pdf'
c=canvas.Canvas(str(file),pagesize=(W,H));c.setTitle('《归零》产品界面设计与交互规则');c.setAuthor('归零产品设计')
page=0; layout=[]
def color(x):return HexColor(x)
def text(x,y,s,size=14,fill=INK):
 c.setFillColor(color(fill));c.setFont('CN',size);c.drawString(x,y,str(s))
def para(s,x,top,width,size=14,leading=22,fill=INK):
 st=ParagraphStyle('p',fontName='CN',fontSize=size,leading=leading,textColor=color(fill),wordWrap='CJK',spaceAfter=0)
 p=Paragraph(s,st);w,h=p.wrap(width,1000);p.drawOn(c,x,top-h);return h
def rect(x,y,w,h,fill=BG,r=0,stroke=None):
 c.setFillColor(color(fill));c.setStrokeColor(color(stroke or fill));c.roundRect(x,y,w,h,r,fill=1,stroke=bool(stroke))
def line(x1,y1,x2,y2):c.setStrokeColor(color(LINE));c.setLineWidth(.8);c.line(x1,y1,x2,y2)
def start(title,kicker='ZERO / INTERFACE & BEHAVIOR',sub=''):
 global page
 page+=1;c.setFillColor(color(BG));c.rect(0,0,W,H,fill=1,stroke=0)
 text(48,H-38,kicker,10,MUTED);text(48,H-80,title,29)
 if sub:text(48,H-106,sub,12,MUTED)
 line(48,46,W-48,46);text(48,26,'归零 · H5 首版  /  产品V2 + 技术V3  /  2026.09.21',9,MUTED);text(W-90,26,f'{page:02}',10,MUTED)
def end():c.showPage()
def clean(sc):return next((UI/'界面图').glob(sc+'_*png'))
_image_cache={}
def image(p,x,y,w,h):
 key=str(p)
 if key not in _image_cache:
  im=Image.open(p).convert('RGB');buf=BytesIO();im.save(buf,format='JPEG',quality=92,subsampling=0);buf.seek(0);_image_cache[key]=ImageReader(buf)
 c.drawImage(_image_cache[key],x,y,width=w,height=h)

# 01 Cover
start('归零','ZERO / PRODUCT DESIGN SPECIFICATION')
text(48,680,'产品界面设计',42);text(48,625,'与交互规则',42)
para('蓝天、山丘与柔软的数字方块。<br/>让每一步解谜，都轻松一点。',50,567,400,18,30,MUTED)
rect(48,367,365,104,'#DDF6EC',20)
text(68,433,'33 张界面与状态图',23);text(68,402,f'{sum(len(s["rules"]) for s in data)} 项编号说明 · 统一视觉与状态规则',13,MUTED)
text(50,286,'交付范围',12,ACCENT)
para('参考用户提供的图片，采用蓝天山丘、深蓝字标、糖果色数块与绿色主按钮。覆盖原有33张页面和状态，保持3×3玩法与完整后端同步规则。',50,261,370,14,24)
text(50,124,'V2.0 · 清新立体版  /  2026.09.21',12,MUTED)
for code,x,y,w in [('03',469,173,202),('09',691,128,232),('21',937,199,190)]:
 h=w*844/390;rect(x-2,y-2,w+4,h+4,'#E7E3DC',8);image(clean(code),x,y,w,h)
end()

# 02 Contents
start('页面索引','01 / READ THIS FIRST','编号对应 PNG 文件名；每页左侧为标注图，右侧为元素规则。')
for j,s in enumerate(data):
 col=0 if j<17 else 1;row=j if j<17 else j-17;x=50+col*564;y=684-row*32
 text(x,y,s['code'],12,ACCENT);text(x+42,y,s['title'],14);text(x+487,y,f'{5+j:02}',11,MUTED);line(x,y-11,x+519,y-11)
para('阅读约定：图片中的蓝色编号仅用于说明，不进入真实游戏。灰色按钮表示当前不可操作。示例进度和成绩用于展示状态，正式数值来自当前关卡及用户记录。',52,113,1050,12,20,MUTED)
end()

# 03 Design system
start('视觉规范 · 清新场景与柔和立体质感','02 / DESIGN LANGUAGE','390 × 844 逻辑画布 · PNG 以 2 倍分辨率输出：780 × 1688')
text(50,672,'01  色彩',18)
palette=[('冰蓝背景',BG),('深蓝文字',INK),('主按钮','#2BBC94'),('数字5 · 粉','#FF7297'),('数字2 · 黄','#FFDC59'),('数字3 · 蓝','#58BBFA')]
for i,(name,v) in enumerate(palette):
 x=50+i*180;rect(x,553,156,83,v,18,LINE if v==BG else None);text(x,532,name,12);text(x,512,v,10,MUTED)
text(50,465,'02  字体与层次',18);text(620,465,'03  布局与组件',18)
para('中文采用苹方，缺字时使用中文无衬线字体；数字使用 Arial。棋盘数字约42px加粗，页面标题23–33px，归零字标45–71px，按钮15–16px，正文14–15px，状态说明11–12px。<br/><br/>数字始终以文字表达，颜色仅作辅助。同一数值保持稳定配色，正式棋盘不展示空格中的0。',50,438,480,14,23)
para('左右边距24px，基础间距8px。棋盘326px、3×3格、格间8px、数块圆角20px。主按钮高54px，弹层按钮高50px，最小触区44×44px。<br/><br/>信息层级：关卡与步数 → 棋盘 → 状态说明 → 三个辅助按钮 → 同步状态。主操作用绿色渐变与高光，数块有内高光和底部阴影；空格下凹，合法目标用蓝色虚线或金白描边。',620,438,505,14,23)
text(50,233,'04  动态反馈',18);text(620,233,'05  统一组件状态',18)
para('按下数块放大1.05倍；搬运约140ms，相减约180ms，归零约240ms。动画时长是实现初值，需真机调优。减少动态效果时取消粒子与放大，保留数值变化。',50,205,480,14,23)
para('按钮：默认 / 按下 / 禁用 / 请求中。数块：空 / 有数 / 选中 / 合法目标 / 非法目标 / 归零。存档：已同步 / 同步中 / 待同步 / 冲突 / 保存失败。',620,205,505,14,23)
end()

# 04 flow
start('体验与状态流转','03 / FLOW','没有额外注册步骤；正式成绩和下一关解锁都以服务端确认为准。')
nodes=[('启动','资源 + 游客身份'),('首页','开始 / 继续'),('对局','移动 / 相减 / 归零'),('结算','回放验证'),('下一关','在线创建对局')]
for i,(a,b) in enumerate(nodes):
 x=50+i*221;rect(x,546,194,117,'#DDF6EC' if i==2 else '#EDF5FD',21);text(x+20,614,a,22);text(x+20,577,b,12,MUTED)
 if i<4:text(x+201,591,'→',18,MUTED)
columns=[('对局内辅助','撤销：恢复上一步与步数。<br/>重开：有历史时确认。<br/>提示：计算中仍可继续操作。<br/>设置 / 规则：返回保留局面。'),('成绩与解锁','本地清空 → 正在确认成绩。<br/>验证成功 → 正式星级与下一关。<br/>离线 / 失败 → 保留待提交路径。<br/>第30关 → 阶段完成，不出现31关。'),('存档与身份','每步本地保存 → 批量云同步。<br/>版本冲突 → 保留副本，用户选择。<br/>保存失败 → 提示离开风险。<br/>身份失效 → 先恢复，再确认新游客。')]
for i,(t,p) in enumerate(columns):
 x=50+i*370;text(x,465,t,20);para(p,x,429,323,14,27)
rect(50,118,1078,114,'#E4F1FF',20)
text(73,200,'设计范围与依据',16)
para('以《归零》小游戏设计方案V2为玩法基线；技术方案V3覆盖“无后端、仅本地存档”的旧描述。首版不设计排行榜、支付、广告和完整管理后台。关卡生成及发布仍按技术方案采用受控命令行；本文件的图片为设计稿，尚非可运行游戏。',73,178,1030,13,22)
end()

# 05..37 each screen
for s in data:
 start(s['title'],'SCREEN '+s['code']+' / ELEMENT RULES',s['sub'])
 x,y,w,h=53,70,304,304*844/390
 rect(x-1,y-1,w+2,h+2,LINE,1);image(UI/'标注图'/f'{s["code"]}.png',x,y,w,h)
 c.bookmarkPage('screen'+s['code']);c.addOutlineEntry(s['code']+' '+s['title'],'screen'+s['code'],0,False)
 top=713;rx=410;rw=716
 for n,(title,body) in enumerate(s['rules'],1):
  c.setFillColor(color(ACCENT));c.circle(rx+12,top-10,11,fill=1,stroke=0);text(rx+5,top-13,f'{n:02}',9,'#FFFFFF');text(rx+35,top-15,title,16)
  htxt=para(body,rx+35,top-29,rw-35,13,20)
  top-=29+htxt+18
  line(rx+35,top+7,rx+rw,top+7)
 layout.append({'page':page,'screen':s['code'],'remaining_bottom':top})
 if top<64:raise RuntimeError(f'PDF page overflow {s["code"]} {top}')
 end()

# 38 global behavior
start('全局元素规则 · 一处定义，所有页面遵循','04 / SHARED RULES','本页补充每张图共用的展示、触控和覆盖层元素。')
globalrows=[
 ('系统区域与装饰','图片顶部时间、信号与底部系统手势条为设备示意，不由游戏绘制。字标、眉题、宣传语、山丘小屋和叶片均不可点击；小屋上的0不参与棋盘运算。蓝色编号不进入产品。'),
 ('导航与覆盖层','左上返回回到来源或首页；右上设置打开设置。设置/规则右上关闭回到原游戏页面，规则左上返回设置。弹层阻断背景输入；一次仅显示一个阻断弹层。'),
 ('按钮、按下和请求中','按下亮度降低或缩小至0.98；抬起触发一次。请求中显示明确动词并禁止重复提交，不使用无限菊花代替出错说明。禁用同时表达原因，不仅降低透明度。'),
 ('文字、数字与空状态','未知数据使用“—”或“读取中”，不使用0冒充。大于99的步数自然增长，不截断；长文案最多两行或换行，不遮挡棋盘。无历史最佳显示“未通关”。'),
 ('触控与打断','棋盘区域禁止滚动，页面列表仍可滚动。只有一个活动指针；多指、pointercancel、切后台取消未提交拖拽。合法松手一次最多一步，动画期避免重复输入。'),
 ('消息优先级','阻断：身份/存档冲突需处理；持久提醒：本地保存失败；轻状态：离线/提示/无解；短提示：非法移动/锁定关卡。高优先级不被“云端已同步”覆盖。'),
 ('声音、震动与动效','移动轻短音、相减轻弹音、归零清亮音；无声音也能判断结果。震动只在设备支持且用户开启时触发。动态效果可依据系统偏好减弱，不改变规则。'),
 ('无障碍与触区','颜色旁始终保留数值、锁图标或文字。交互控件触区至少44×44逻辑像素；可聚焦并提供文本语义。Canvas实现须补等价的可访问控件，按钮焦点顺序遵循阅读顺序。')]
top=692
for n,(t,b) in enumerate(globalrows):
 text(50,top,f'{n+1:02}',12,ACCENT);text(92,top,t,16);hh=para(b,332,top+3,790,13,21);line(50,top-hh-16,1128,top-hh-16);top-=max(48,hh)+25
end()

# 39 adaptation and data matrix
start('适配与数据规则 · 开发落地边界','05 / IMPLEMENTATION HANDOFF','此处说明尺寸与状态的适配行为，不扩大首版功能范围。')
text(50,676,'手机与平台适配',20)
para('常规竖屏：基准390×844，棋盘宽度=min(可用宽度−48px，可用高度扣除操作区后的空间)。窄屏按比例收紧棋盘与间距，数字不小于32px、按钮触区不小于44px。',50,647,1040,14,24)
para('短屏：先压缩装饰标题和多余留白，保留完整棋盘与操作区；设置、规则和选关允许页面滚动。手机横屏：保留完整棋盘与按钮，可切左右分栏，顶部轻提示“竖屏体验更舒适”，不加遮挡式强制旋转页。',50,579,1040,14,24)
para('H5：跟随动态可视高度及安全区变化。微信/抖音：避让系统胶囊，替换登录与生命周期适配；不在H5图里假造平台按钮。跨平台身份默认独立，未绑定时不显示“跨端同步成功”。平台版为后续适配，本册为H5设计V2。',50,511,1040,14,24)
text(50,421,'数据与显示的唯一依据',20)
rows=[('当前棋盘 / 步数','本局初始关卡版本 + 撤销后的有效动作路径。','本地立即更新，不等待网络。'),('星级 / 历史最佳 / 解锁','服务器回放验证后的成绩和汇总。','离线只显示预计，不正式解锁。'),('提示 / 无解','针对当前棋盘版本的本地求解结果。','超时=未知；已证明无解才报死局。'),('同步 / 冲突 / 身份','服务器确认、存档版本及有效会话。','不以步数多少或昵称判断归属。')]
for i,(a,b,d) in enumerate(rows):
 y=363-i*60;rect(50,y-35,1078,56,'#EDF5FD' if i%2==0 else BG,8);text(66,y,a,13);para(b,310,y+10,459,12,19);para(d,814,y+10,290,12,19,MUTED)
para('验收重点：对照33张状态图检查入口与返回；验证前三关合法路径、撤销计步、提示过期、重复提交、离线补交、冲突选择和身份失效。示例动画参数与触控吸附半径需在真机试玩后微调；本册不宣称已完成真实游戏或平台接入测试。',50,112,1067,12,21,MUTED)
end();c.save()

# Companion Markdown with the same source of truth.
md=['# 《归零》产品界面设计与交互规则','',f'版本：V2.0 · 清新立体版 · 2026-09-21 · 33张界面图 · {len(PdfReader(str(file)).pages)}页PDF','',
 '依据：产品设计V2 + 含后端技术方案V3。V3覆盖旧的无后端约束。本文件仅定义H5首版玩家界面，非游戏实现。','',
 '参考用户提供的清新立体风格图片重设计。图片中的蓝色序号是说明标记，不进入产品；界面图目录为无标注原图。所有示例数据均为展示用。','']
for s in data:
 md+=['## '+s['code']+' '+s['title'],'',s['sub'],'',f'![{s["title"]}](./界面图/{clean(s["code"]).name})','']
 for n,(t,b) in enumerate(s['rules'],1):md += [f'**{n:02} {t}：** {b}','']
md+=['## 全局元素规则','']
for t,b in globalrows:md += ['**'+t+'：** '+b,'']
(UI/'《归零》界面元素规则.md').write_text('\n'.join(md))
(ROOT.parent/'docs/tmp/pdfs/pdf-layout-check.json').write_text(json.dumps(layout,ensure_ascii=False,indent=2))

# Export review sheets, no crop or alteration of the individual UI images.
font='/System/Library/Fonts/Supplemental/Arial Unicode.ttf';f=ImageFont.truetype(font,22);big=ImageFont.truetype(font,42)
for part in range(math.ceil(len(data)/8)):
 group=data[part*8:(part+1)*8];im=Image.new('RGB',(1680,2020),'#E4F0FB');d=ImageDraw.Draw(im)
 d.text((50,35),f'归零 / 界面设计总览 {part+1:02}',font=big,fill=INK)
 for i,s in enumerate(group):
  x=42+(i%4)*410;y=131+(i//4)*938;pic=Image.open(clean(s['code']));pic=pic.resize((374,809),Image.Resampling.LANCZOS);im.paste(pic,(x,y+41));d.text((x,y),s['code']+' '+s['title'],font=f,fill=INK)
 im.save(UI/f'界面总览_{part+1:02}.jpg',quality=93)

preview=Image.new('RGB',(1720,1060),'#E4F0FB');d=ImageDraw.Draw(preview);d.text((45,35),'归零 / H5 产品界面',font=big,fill=INK)
for i,code in enumerate(['03','05','09','21']):
 im=Image.open(clean(code));im=im.resize((374,809),Image.Resampling.LANCZOS);preview.paste(im,(45+i*420,135))
d.text((45,990),'33 张页面与状态图 · 逐项交互与展示规则',font=f,fill=MUTED);preview.save(UI/'设计预览.jpg',quality=94)

zip_path=ROOT.parent/'docs/output/《归零》产品界面设计交付包.zip'
with zipfile.ZipFile(zip_path,'w',zipfile.ZIP_DEFLATED) as z:
 z.write(file,'PDF/'+file.name)
 z.write(ROOT/'assets/scenery-v2.png','美术素材/scenery-v2.png')
 z.write(ROOT.parent/'docs/美术说明.md','美术素材/美术说明.md')
 for p in sorted(UI.rglob('*')):
  if p.is_file() and p.suffix in ['.png','.jpg','.md','.html']: z.write(p,'界面设计/'+str(p.relative_to(UI)))
print(json.dumps({'pdf_pages':len(PdfReader(str(file)).pages),'screens':len(data),'element_rules':sum(len(s['rules']) for s in data),'pdf_mb':round(file.stat().st_size/1e6,2),'zip_mb':round(zip_path.stat().st_size/1e6,2),'min_content_bottom':min(i['remaining_bottom'] for i in layout)},ensure_ascii=False))
