/* Rayhan Online Shop bilingual UI. Existing product values remain the fallback. */
(() => {
  const KEY = "ros_language";
  const translations = {
    "⌂ হোম":"⌂ Home","🛏 বেডশিট":"🛏 Bed Sheets","👗 লেডিস ড্রেস":"👗 Ladies' Dresses","★ অফারসমূহ":"★ Offers","আমাদের সম্পর্কে":"About Us","☎ যোগাযোগ":"☎ Contact",
    "🛒 কার্ট":"🛒 Cart","কার্ট":"Cart","এখনই কিনুন":"Shop Now","এখনই অর্ডার করুন":"Order Now","জনপ্রিয় পণ্যসমূহ":"Popular Products","বেডশিট ও লেডিস ড্রেসের পছন্দের কালেকশন":"Our Bed Sheet & Ladies' Dress Collection",
    "পণ্যের নাম লিখে খুঁজুন...":"Search products...","পণ্য খুঁজুন...":"Search products...","বেডশিট কালেকশন":"Bed Sheet Collection","লেডিস ড্রেস কালেকশন":"Ladies' Dress Collection",
    "আপনার পছন্দের সুন্দর ও স্টাইলিশ ড্রেস দেখুন":"Explore beautiful and stylish dresses","পছন্দের বেডশিট কালেকশন দেখুন":"Explore our bed sheet collection","আরও পণ্য দেখুন":"More Products","পণ্যের বিবরণ ও অর্ডার":"Product details & order",
    "কার্টে যোগ":"Add to Cart","অর্ডার করুন":"Order Now","আপনার শপিং কার্ট":"Your Shopping Cart","বন্ধ":"Close","আপনার কার্ট এখন খালি।":"Your cart is empty.",
    "সর্বমোট:":"Total:","আপনার নাম":"Your Name","নাম লিখুন":"Enter your name","মোবাইল নম্বর":"Mobile Number","জেলা":"District","ডেলিভারি ঠিকানা":"Delivery Address","সম্পূর্ণ ঠিকানা":"Full address",
    "পেমেন্ট পদ্ধতি":"Payment Method","অর্ডার কনফার্ম করুন":"Confirm Order","পণ্য পেয়ে টাকা দিন":"Pay on delivery","পাসওয়ার্ড":"Password","পাসওয়ার্ড":"Password",
    "লগইন করুন":"Log In","লগআউট":"Log Out","নতুন পণ্য যোগ করুন":"Add New Product","পণ্য যোগ করুন":"Add Product","গ্রাহকের অর্ডার":"Customer Orders","পণ্যসমূহ":"Products",
    "আমাদের পণ্যসমূহ":"Our Products","আপনার পছন্দের পণ্যটি খুঁজে নিন":"Find the product you love","আমাদের সম্পর্কে":"About Us","সারা বাংলাদেশে ডেলিভারি":"Delivery across Bangladesh",
    "নিরাপদ পেমেন্ট":"Secure Payment","24/7 কাস্টমার সাপোর্ট":"24/7 Customer Support","অর্ডার সহায়তা":"Order Support","দ্রুত লিংক":"Quick Links",
    "পণ্য লোড হচ্ছে...":"Loading products...","পণ্য লোড হচ্ছে…":"Loading products…","এখনো কোনো পণ্য নেই।":"No products yet.","পণ্যটি খুঁজে পাওয়া যায়নি":"Product not found",
    "বিস্তারিত দেখুন →":"View Details →","ছবি জুম করতে + / − চাপুন":"Press + / − to zoom","প্রোডাক্টের ছবি":"Product image","পণ্যের নাম":"Product name","দাম (৳)":"Price (৳)",
    "ক্যাটাগরি":"Category","স্টক সংখ্যা":"Stock quantity","সংক্ষিপ্ত বিবরণ":"Short description","ছবির URL (ঐচ্ছিক)":"Image URL (optional)",
    "অ্যাডমিন ইমেইল":"Admin Email","ড্যাশবোর্ড":"Dashboard","পণ্য পরিচালনা":"Manage Products","অর্ডার পরিচালনা":"Manage Orders","সংরক্ষণ করুন":"Save",
    "পণ্য সম্পাদনা":"Edit Product","সক্রিয়":"Active","লুকানো":"Hidden","এডিট":"Edit","ডিলিট":"Delete","সব অর্ডার দেখুন":"View all orders","স্টক:":"Stock:","পাওয়া যাচ্ছে":"Available","স্টক সীমিত / নিশ্চিত করুন":"Limited stock / confirm",
    "আপনার পছন্দের আরও কালেকশন":"More collections you may like","নিচের পণ্যগুলো থেকে অন্য পণ্য বেছে নিন":"Choose another product below",
    "পণ্যটি পাওয়া যায়নি অথবা বর্তমানে সক্রিয় নেই।":"Product not found or currently unavailable.",
    "পণ্যের নাম (বাংলা)":"Product name (Bengali)","ক্যাটাগরি (বাংলা)":"Category (Bengali)","বিবরণ (বাংলা)":"Description (Bengali)",
    "সম্পূর্ণ বিবরণ:":"Full description:","বিস্তারিত দেখুন ＋":"View details ＋","বিস্তারিত বন্ধ করুন −":"Close details −",
    "অর্ডার কনফার্ম হয়েছে!":"Order confirmed!","আপনার অর্ডারটি সফলভাবে গ্রহণ করা হয়েছে।":"Your order has been received successfully.",
    "অর্ডারের এই আইডিটি সংরক্ষণ করুন।":"Please save this order ID.","ঠিক আছে":"OK","কার্টে যোগ হয়েছে":"Added to cart",
    "পেমেন্ট নির্দেশনা":"Payment instructions","প্রথমে কার্টে পণ্য যোগ করুন।":"Add a product to your cart first.",
    "নাম, মোবাইল নম্বর ও ঠিকানা পূরণ করুন।":"Please enter your name, mobile number and address.",
    "bKash/Nagad Transaction ID লিখুন।":"Enter the bKash/Nagad transaction ID.",
    "সুন্দর ঘর,":"A beautiful home,","সুন্দর জীবন":"A beautiful life",
    "প্রিমিয়াম বেডশিট ও স্টাইলিশ লেডিস ড্রেস এখন আরও সাশ্রয়ী মূল্যে!":"Premium bedsheets and stylish ladies' dresses at even better prices!",
    "বেডশিট":"Bed Sheets","লেডিস ড্রেস":"Ladies' Dresses","বিশেষ অফার!":"Special Offer!",
    "পছন্দের পণ্যে আকর্ষণীয় ছাড়!":"Exciting discounts on selected products!",
    "সারা বাংলাদেশে":"Across Bangladesh","ডেলিভারি সুবিধা":"Delivery available",
    "কাস্টমার সাপোর্ট":"Customer Support","প্রয়োজনে যোগাযোগ করুন":"Contact us when needed",
    "Rayhan Online Shop সম্পর্কে":"About Rayhan Online Shop",
    "সহজ, স্বচ্ছ ও স্বাচ্ছন্দ্যময় অনলাইন কেনাকাটার অভিজ্ঞতা দেওয়াই আমাদের লক্ষ্য।":"Our goal is to provide a simple, transparent and convenient online shopping experience.",
    "পেমেন্ট: ক্যাশ অন ডেলিভারি। আপনার প্রয়োজনীয় পণ্য কেনাকাটার সহজ অনলাইন ঠিকানা।":"Payment: Cash on Delivery. Your easy destination for everyday shopping.",
    "হোম":"Home","অর্ডার করার সময় আপনার সঠিক মোবাইল নম্বর ও ঠিকানা দিন।":"Please enter your correct mobile number and address when ordering.",
    "যোগাযোগের তথ্য":"Contact Information","ফোন:":"Phone:","ইমেইল:":"Email:","ঠিকানা:":"Address:"
  };
  const reverse = Object.fromEntries(Object.entries(translations).map(([bn,en]) => [en,bn]));
  let lang = localStorage.getItem(KEY) === "en" ? "en" : "bn";
  const choose = (bn,en) => lang === "en" ? (en || bn || "") : (bn || en || "");
  window.rosProductName = p => choose(p?.name_bn || p?.name, p?.name_en || p?.name);
  window.rosProductDescription = p => choose(p?.description_bn || p?.description, p?.description_en || p?.description);
  window.rosProductCategory = p => choose(p?.category_bn || p?.category, p?.category_en || p?.category);
  window.rosLanguage = () => lang;
  function translateText(node) {
    if (!node || node.nodeType !== Node.TEXT_NODE) return;
    const raw = node.nodeValue;
    const trimmed = raw.trim();
    if (!trimmed) return;
    const dictionary = lang === "en" ? translations : reverse;
    let translatedText = raw;
    const entries = Object.entries(dictionary).sort((a,b) => b[0].length - a[0].length);
    for (const [from,to] of entries) { if (translatedText.includes(from)) translatedText = translatedText.split(from).join(to); }
    if (translatedText !== raw) node.nodeValue = translatedText;
  }
  function apply(root=document.body) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let node; while ((node = walker.nextNode())) translateText(node);
    root.querySelectorAll?.("input[placeholder],textarea[placeholder],button[aria-label],img[alt],label").forEach(el => {
      const attr = el.hasAttribute("placeholder") ? "placeholder" : el.hasAttribute("aria-label") ? "aria-label" : el.hasAttribute("alt") ? "alt" : null;
      if (attr) { const v=el.getAttribute(attr); const t=lang==="en"?translations[v]:reverse[v]; if(t) el.setAttribute(attr,t); }
    });
  }
  function setLanguage(next) {
    lang = next === "en" ? "en" : "bn"; localStorage.setItem(KEY,lang);
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-ros-language]").forEach(b => { b.textContent = lang==="en" ? "বাংলা" : "English"; b.setAttribute("aria-label", lang==="en" ? "Switch to Bengali" : "Switch to English"); });
    apply();
    document.dispatchEvent(new CustomEvent("ros-language-change",{detail:{language:lang}}));
  }
  window.rosSetLanguage = setLanguage;
  function addSwitcher() {
    if (document.querySelector("[data-ros-language]")) return;
    const button=document.createElement("button");
    button.type="button"; button.dataset.rosLanguage="1"; button.className="btn light";
    button.style.cssText="padding:8px 12px;border-radius:9px;font-weight:700;white-space:nowrap;background:var(--mint,#e8f3eb);color:var(--green,#145c39);border:0";
    button.addEventListener("click",()=>setLanguage(lang==="bn"?"en":"bn"));
    const hosts=[...document.querySelectorAll("header .actions, #adminPanel .modal-head, .admin .modal-head, #loginScreen .login-card, .topbar .userline, .topbar")];
    const host=hosts.find(el=>el.getClientRects().length>0);
    if(host) host.appendChild(button);
    setLanguage(lang);
  }
  const observer = new MutationObserver(records => records.forEach(r => r.addedNodes.forEach(n => { if(n.nodeType===Node.TEXT_NODE)translateText(n); else if(n.nodeType===Node.ELEMENT_NODE)apply(n); })));
  document.addEventListener("DOMContentLoaded",()=>{addSwitcher();apply();observer.observe(document.body,{childList:true,subtree:true});});
  if(document.readyState!=="loading"){addSwitcher();apply();observer.observe(document.body,{childList:true,subtree:true});}
})();