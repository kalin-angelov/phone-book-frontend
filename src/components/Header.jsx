const Header = () => {
    return (
        <header>
            <nav>
        
                <div className="search-section">
                    <label for="filter">Filter</label>
                    <select name="filter" id="filter">
                        <option value="filter">Friend</option>
                        <option value="filter">Family</option>
                        <option value="filter">Work</option>
                        <option value="filters">Hobby</option>
                    </select>
                </div>

            </nav>
        </header>
    )
};

export default Header;
