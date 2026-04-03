export default function Footer() {
  return (
    <footer className="bg-[#2b1d16] text-[#f4e6d4] py-12 px-6">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">
        
        {/* Brand Info */}
        <div>
          <h2 className="text-2xl font-bold mb-4 tracking-wide">MILTON’S</h2>
          <p className="text-sm leading-relaxed text-[#cbb9a4]">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. 
            Integer consequat libero non dignissim, sed convallis 
            libero facilisis. Nulla facilisi. Sed consectetur metus 
            vitae vehicula gravida.
          </p>
        </div>

        {/* Pages */}
        <div>
          <h3 className="text-lg font-semibold mb-4 text-[#e4caa1]">Page</h3>
          <ul className="space-y-2 text-sm text-[#cbb9a4]">
            <li><a href="/" className="hover:text-white transition">Home</a></li>
            <li><a href="/menu" className="hover:text-white transition">Menu</a></li>
            <li><a href="/about" className="hover:text-white transition">About</a></li>
            <li><a href="/favorite" className="hover:text-white transition">Favorite</a></li>
          </ul>
        </div>

        {/* Links */}
        <div>
          <h3 className="text-lg font-semibold mb-4 text-[#e4caa1]">Links</h3>
          <ul className="space-y-2 text-sm text-[#cbb9a4]">
            <li><a href="#" className="hover:text-white transition">Facebook</a></li>
            <li><a href="#" className="hover:text-white transition">Instagram</a></li>
            <li><a href="#" className="hover:text-white transition">Pinterest</a></li>
            <li><a href="#" className="hover:text-white transition">LinkedIn</a></li>
          </ul>
        </div>

        {/* Contacts */}
        <div>
          <h3 className="text-lg font-semibold mb-4 text-[#e4caa1]">Contacts</h3>
          <ul className="space-y-2 text-sm text-[#cbb9a4]">
            <li>House No 22, Street, City</li>
            <li>📞 +123 4567 8910</li>
            <li>✉️ yourmail@domain.com</li>
            <li>🌐 www.yourwebsite.com</li>
          </ul>
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-[#3b2b21] mt-10 pt-6 text-center text-xs text-[#cbb9a4]">
        © All copyrights are reserved by <span className="font-semibold text-[#e4caa1]">YourCompanyName</span>
      </div>
    </footer>
  );
}
