const Footer = () => {
  return (
    <footer className="bg-[#070617] text-gray-300 py-12 px-6 
      shadow-[0_0px_40px_rgba(0,0,0,0.60)]">
      
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        
        {/* Branding */}
        <div>
          <h2 className="text-white font-bold text-2xl mb-4">ComponentVault</h2>
          <p className="text-gray-400 text-sm">
            Build modern websites quickly with Tailwind CSS style components.
          </p>
        </div>

        {/* Docs */}
        <div>
          <h3 className="font-semibold text-white mb-4">Docs</h3>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-white transition">Getting Started</a></li>
            <li><a href="#" className="hover:text-white transition">Installation</a></li>
            <li><a href="#" className="hover:text-white transition">Configuration</a></li>
            <li><a href="#" className="hover:text-white transition">Customization</a></li>
          </ul>
        </div>

        {/* Components */}
        <div>
          <h3 className="font-semibold text-white mb-4">Components</h3>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-white transition">Buttons</a></li>
            <li><a href="#" className="hover:text-white transition">Cards</a></li>
            <li><a href="#" className="hover:text-white transition">Forms</a></li>
            <li><a href="#" className="hover:text-white transition">Modals</a></li>
          </ul>
        </div>

        {/* Community */}
        <div>
          <h3 className="font-semibold text-white mb-4">Community</h3>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-white transition">GitHub</a></li>
            <li><a href="#" className="hover:text-white transition">Discord</a></li>
            <li><a href="#" className="hover:text-white transition">Twitter</a></li>
            <li><a href="#" className="hover:text-white transition">Blog</a></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 py-5 mt-8">
        <div className="max-w-6xl mx-auto px-6 text-sm text-gray-400 flex justify-between items-center">
          <div>© SecureAPI — All rights reserved.</div>
          <div className="flex gap-4">
            <a className="hover:underline">Privacy</a>
            <a className="hover:underline">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
