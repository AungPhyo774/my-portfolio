
function Footer() {

  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">

      <p>
        © {currentYear} Aung Phyo Hein.
        All Rights Reserved.
      </p>

      <p>
        Built with React.
      </p>

    </footer>
  );
}

export default Footer;
