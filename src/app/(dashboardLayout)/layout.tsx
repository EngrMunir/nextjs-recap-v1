
const DashboardLayout = ({children}: Readonly<{
  children: React.ReactNode;
}>) => {
    return (
        <div>
            <header>Navbar</header>
            {children}
            <footer>Footer</footer>
        </div>
    );
};

export default DashboardLayout;