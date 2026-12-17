import { useMemo, useState } from 'react'
import { Search, UserRound, Heart, ShoppingBag, Menu, X, ChevronDown, ArrowRight, Camera, UsersRound, PlayCircle, Plus, Minus, Check } from 'lucide-react'

const products = [
  {id:1,name:'Áo Rouge Tweed',price:3141000,old:3490000,tag:'NEW',img:'https://cotton4u.vn/ivy2/images/color/032.png'},
  {id:2,name:'Áo lụa Crimson Muse',price:891000,old:990000,tag:'NEW',img:'https://cotton4u.vn/ivy2/images/color/064.png'},
  {id:3,name:'Chân Váy Blanche Chic',price:1161000,old:1290000,tag:'NEW',img:'https://cotton4u.vn/ivy2/images/color/049.png'},
  {id:4,name:'Đầm A-line Eternal',price:1431000,old:1590000,tag:'-10%',img:'https://cotton4u.vn/ivy2/images/color/031.png'},
  {id:5,name:'Áo Sơ Mi Rosie Bloom',price:1125000,old:1250000,tag:'NEW',img:'https://cotton4u.vn/ivy2/images/color/h26.png'},
  {id:6,name:'Áo lụa Scarlet Lady',price:1251000,old:1390000,tag:'NEW',img:'https://cotton4u.vn/ivy2/images/color/h31.png'},
  {id:7,name:'Áo sơ mi Ruby Peplum',price:1071000,old:1190000,tag:'NEW',img:'https://cotton4u.vn/ivy2/images/color/h01.png'},
  {id:8,name:'Chân váy Noir Classique',price:1161000,old:1290000,tag:'NEW',img:'https://cotton4u.vn/ivy2/images/color/002.png'},
]
const best = [
  {id:9,name:'Áo thun Basic',price:531000,old:590000,img:'https://cotton4u.vn/ivy2/images/color/001.png'},
  {id:10,name:'Áo ren kiểu cổ Polo',price:1341000,old:1490000,img:'https://cotton4u.vn/ivy2/images/color/h62.png'},
  {id:11,name:'Áo công sở họa tiết Olive',price:891000,old:990000,img:'https://cotton4u.vn/ivy2/images/color/018.png'},
  {id:12,name:'Chân váy ren hai lớp',price:1791000,old:1990000,img:'https://cotton4u.vn/ivy2/images/color/h09.png'},
]
const money = n => new Intl.NumberFormat('vi-VN').format(n)+'đ'

function ProductCard({item,onAdd,onLike,liked}) {
  const [size,setSize]=useState('')
  return <article className="product-card">
    <div className="product-photo"><img src={item.img} alt={item.name} loading="lazy" onError={e=>{e.currentTarget.src='https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=700&q=80'}}/>
      <span className="tag">{item.tag||'BEST SELLER'}</span>
      <button className={'heart '+(liked?'active':'')} onClick={()=>onLike(item.id)} aria-label="Yêu thích"><Heart size={19} fill={liked?'currentColor':'none'}/></button>
      <div className="quick-sizes">{['S','M','L','XL','XXL'].map(s=><button key={s} className={size===s?'selected':''} onClick={()=>setSize(s)}>{s}</button>)}</div>
      <button className="quick-add" onClick={()=>onAdd(item,size)}><ShoppingBag size={15}/> Thêm vào giỏ</button>
    </div>
    <div className="product-info"><h3>{item.name}</h3><div className="prices"><b>{money(item.price)}</b>{item.old&&<del>{money(item.old)}</del>}</div></div>
  </article>
}

function App(){
  const [searchOpen,setSearchOpen]=useState(false),[query,setQuery]=useState(''),[cart,setCart]=useState([]),[liked,setLiked]=useState([]),[mobile,setMobile]=useState(false),[notice,setNotice]=useState('')
  const filtered=useMemo(()=>products.filter(p=>p.name.toLowerCase().includes(query.toLowerCase())),[query])
  const add=(item,size)=>{if(!size){setNotice('Vui lòng chọn size trước khi thêm vào giỏ');return}setCart(c=>[...c,{...item,size}]);setNotice('Đã thêm '+item.name+' · size '+size+' vào giỏ hàng')}
  const like=id=>setLiked(v=>v.includes(id)?v.filter(x=>x!==id):[...v,id])
  return <div className="app">
    <div className="topline">✨ ƯU ĐÃI ĐẶC BIỆT · FREESHIP CHO ĐƠN HÀNG TỪ 1.000.000Đ <span> | </span> KHÁM PHÁ NGAY</div>
    <header className="header">
      <button className="mobile-menu icon-btn" onClick={()=>setMobile(!mobile)} aria-label="Menu">{mobile?<X/>:<Menu/>}</button>
      <div className="brand">IVY<span> moda</span></div>
      <nav className={mobile?'nav open':'nav'}>
        <a href="#new">NEW ARRIVAL</a><a href="#women">NỮ <ChevronDown size={13}/></a><a href="#men">NAM <ChevronDown size={13}/></a><a href="#kids">TRẺ EM</a><a href="#sale" className="sale-link">SALE</a><a href="#collection">BỘ SƯU TẬP</a>
      </nav>
      <div className="header-actions">
        <button className="icon-btn" onClick={()=>setSearchOpen(!searchOpen)} aria-label="Tìm kiếm"><Search/></button>
        <button className="icon-btn desktop-only" aria-label="Tài khoản"><UserRound/></button>
        <button className="icon-btn desktop-only" aria-label="Yêu thích"><Heart/><small>{liked.length||''}</small></button>
        <button className="icon-btn bag" aria-label="Giỏ hàng"><ShoppingBag/><small>{cart.length}</small></button>
      </div>
    </header>
    {searchOpen&&<div className="search-panel"><Search size={18}/><input autoFocus placeholder="Tìm kiếm sản phẩm..." value={query} onChange={e=>setQuery(e.target.value)}/><button onClick={()=>{setSearchOpen(false);setQuery('')}}><X/></button></div>}
    <main>
      <section className="hero" id="collection"><img src="https://pubcdn.ivymoda.com/files/news/2026/12/01/0f6d8f4d2f4f4b4c8d5f6b2a1a9d2f10.jpg" onError={e=>e.currentTarget.src='https://images.unsplash.com/photo-1483985988355-763728e1935b?w=2000&q=85'} alt="IVY moda collection"/><div className="hero-copy"><span>THE NEW COLLECTION</span><h1>CHẠM VÀO<br/>PHONG CÁCH</h1><p>Thanh lịch trong từng chuyển động</p><a href="#new">KHÁM PHÁ NGAY <ArrowRight size={16}/></a></div><div className="hero-index">01 / 03</div></section>
      <div className="service-strip"><div><span>01</span><b>GIAO HÀNG TOÀN QUỐC</b><small>Thanh toán khi nhận hàng</small></div><div><span>02</span><b>ĐỔI HÀNG DỄ DÀNG</b><small>Trong vòng 30 ngày</small></div><div><span>03</span><b>THANH TOÁN BẢO MẬT</b><small>Nhiều phương thức linh hoạt</small></div></div>
      <section className="section" id="new"><div className="section-heading"><div><span className="eyebrow">DISCOVER YOUR STYLE</span><h2>NEW ARRIVAL</h2></div><a href="#women">XEM TẤT CẢ <ArrowRight size={15}/></a></div><div className="tabs"><button className="active">IVY moda</button><button>Metagent</button></div>
        <div className="product-grid">{(query?filtered:products).map(p=><ProductCard key={p.id} item={p} onAdd={add} onLike={like} liked={liked.includes(p.id)}/>)}</div>
        {query&&filtered.length===0&&<p className="empty">Không tìm thấy sản phẩm phù hợp.</p>}
      </section>
      <section className="campaign" id="women"><div className="campaign-image"><img src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=1200&q=85" alt="Women's collection"/></div><div className="campaign-text"><span>IVY MODA · WOMAN</span><h2>VẺ ĐẸP<br/>CỦA RIÊNG BẠN</h2><p>Khám phá những thiết kế tôn vinh nét thanh lịch và khí chất riêng.</p><a href="#new">KHÁM PHÁ BỘ SƯU TẬP <ArrowRight size={16}/></a></div></section>
      <section className="section best-section" id="men"><div className="section-heading"><div><span className="eyebrow">MOST LOVED ITEMS</span><h2>BEST SELLER</h2></div><a href="#new">XEM TẤT CẢ <ArrowRight size={15}/></a></div><div className="product-grid">{best.map(p=><ProductCard key={p.id} item={p} onAdd={add} onLike={like} liked={liked.includes(p.id)}/>)}</div></section>
      <section className="sale-banner" id="sale"><div><span>END OF YEAR SALE</span><h2>ƯU ĐÃI CUỐI NĂM</h2><p>Giá cuối chỉ từ <b>199K</b></p><a href="#new">MUA SẮM NGAY <ArrowRight size={16}/></a></div></section>
      <section className="newsletter"><div><span className="eyebrow">STAY IN TOUCH</span><h2>ĐĂNG KÝ NHẬN TIN</h2><p>Nhận thông tin bộ sưu tập mới và ưu đãi độc quyền từ IVY moda.</p></div><form onSubmit={e=>{e.preventDefault();setNotice('Cảm ơn bạn đã đăng ký nhận tin!')}}><input type="email" required placeholder="Nhập địa chỉ email của bạn"/><button>ĐĂNG KÝ <ArrowRight size={15}/></button></form></section>
    </main>
    <footer><div className="footer-main"><div className="footer-brand"><div className="brand">IVY<span> moda</span></div><p>Thời trang cho phong cách sống hiện đại. Tự tin thể hiện cá tính của bạn cùng IVY moda.</p><div className="socials"><a href="#facebook"><UsersRound/></a><a href="#instagram"><Camera/></a><a href="#youtube"><PlayCircle/></a></div></div><div><h4>VỀ IVY MODA</h4><a href="#about">Giới thiệu</a><a href="#stores">Hệ thống cửa hàng</a><a href="#careers">Tuyển dụng</a></div><div><h4>DỊCH VỤ KHÁCH HÀNG</h4><a href="#guide">Hướng dẫn mua hàng</a><a href="#payment">Chính sách thanh toán</a><a href="#return">Chính sách đổi trả</a><a href="#shipping">Chính sách giao nhận</a></div><div><h4>LIÊN HỆ</h4><p>Hotline: 0246 662 3434</p><p>Email: support@ivymoda.com</p><p>Live Chat · 08:00 – 22:00</p></div></div><div className="footer-bottom"><span>© 2026 IVY moda. All rights reserved.</span><span>Privacy Policy　 ·　 Terms & Conditions</span></div></footer>
    {notice&&<div className="toast"><Check size={17}/>{notice}<button onClick={()=>setNotice('')}><X size={15}/></button></div>}
    {cart.length>0&&<div className="cart-pill"><ShoppingBag size={16}/> {cart.length} sản phẩm trong giỏ</div>}
  </div>
}
export default App
