// ১. পেজ পরিবর্তন করার ফাংশন
function switchPage(pageId, menuItem) {
    // সব পেজ লুকিয়ে ফেলা
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => page.classList.remove('active-page'));

    // সব মেনু আইটেম থেকে একটিভ ডিজাইন ক্লাস সরানো
    const menuItems = document.querySelectorAll('.menu-item');
    menuItems.forEach(item => item.classList.remove('active'));

    // নির্দিষ্ট পেজ এবং মেনু আইটেম একটিভ করা
    document.getElementById(pageId).classList.add('active-page');
    
    // যদি মেনু আইটেম অবজেক্টটি পাস করা হয় তবে একটিভ করা
    if(menuItem) {
        menuItem.classList.add('active');
    }

    // স্ক্রিনটি আলতো করে উপরে নিয়ে যাওয়া
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ২. প্রোডাক্ট সিলেক্ট করে অর্ডার পেজে পাঠানোর ফাংশন
function orderProduct(productName) {
    // অর্ডার ফর্মের সিলেক্ট বক্সে প্রোডাক্টের নাম সেট করা
    const selectBox = document.getElementById('productSelect');
    selectBox.value = productName;
    
    // মেনুবারের 'অর্ডার ফর্ম' বাটনটিকে একটিভ দেখানো
    const menuItems = document.querySelectorAll('.menu-item');
    menuItems.forEach(item => item.classList.remove('active'));
    menuItems[2].classList.add('active'); // ৩ নম্বর বাটনটি অর্ডার ফর্মের
    
    // অর্ডার পেজটি ওপেন করা
    switchPage('checkout');
}

// ৩. অর্ডার সাবমিট করার পর অ্যালার্ট দেখানোর ফাংশন
function confirmOrder(event) {
    event.preventDefault();
    alert('ধন্যবাদ! আপনার অর্ডারটি সফলভাবে গ্রহণ করা হয়েছে। আমাদের প্রতিনিধি শীঘ্রই আপনার সাথে যোগাযোগ করবেন।');
    document.getElementById('orderForm').reset();
    // অর্ডার শেষে আবার হোম পেজে ফেরত নিয়ে যাওয়া
    const menuItems = document.querySelectorAll('.menu-item');
    switchPage('home', menuItems[0]);
}
