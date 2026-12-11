function PageHeader({page, theme, toggleTheme, showForm, toggleForm}) {

    return (
        <div id="page-header">
                <span id="page-name">{page}</span>
                <div id="header-buttons">
                    <div id="theme-buttom">
                        <button onClick={toggleTheme}>{theme === "light" ? "Light Theme" : "Dark Theme"}</button>
                    </div>
                    {page != "Dashboard" &&
                    (
                        <div id="form-button">
                        <button onClick={toggleForm}>{showForm ? "Cancel" : "Create +"}</button>
                        </div>
                    )}
                </div>
        </div>
    )
}

export default PageHeader;