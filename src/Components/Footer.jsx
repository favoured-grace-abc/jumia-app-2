function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-100">
      <div className="mx-auto max-w-6xl px-6 py-10 grid gap-8 md:grid-cols-4">
        <div>
          <h3 className="text-xl font-semibold mb-4">Jumia</h3>
          <p className="text-sm text-slate-400">
            Discover great deals across electronics, fashion, groceries, and
            more. Shop smart, fast, and secure with Jumia.
          </p>
        </div>

        <div>
          <h4 className="text-lg font-semibold mb-3">Customer Care</h4>
          <ul className="space-y-2 text-sm text-slate-400">
            <li>Help Center</li>
            <li>Track Order</li>
            <li>Return Policy</li>
            <li>Payment Options</li>
          </ul>
        </div>

        <div>
          <h4 className="text-lg font-semibold mb-3">About</h4>
          <ul className="space-y-2 text-sm text-slate-400">
            <li>About Jumia</li>
            <li>Careers</li>
            <li>Become a Seller</li>
            <li>Terms & Conditions</li>
          </ul>
        </div>

        <div>
          <h4 className="text-lg font-semibold mb-3">Connect</h4>
          <ul className="space-y-2 text-sm text-slate-400">
            <li>Facebook</li>
            <li>Twitter</li>
            <li>Instagram</li>
            <li>Contact Us</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-800 px-6 py-4 text-center text-sm text-slate-500">
        © {new Date().getFullYear()} Jumia. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
