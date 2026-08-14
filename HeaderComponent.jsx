function HeaderComponent({logoImg,iconMenuImg,iconMenuCloseImg, 
                          showMenuIcon, handleButtonClick}){
    return(
        <header className="header-part">
            <img src={logoImg}
            className="logo-part"
            alt="W.Neues"/>
            <div className="menu-part-container">
             {showMenuIcon &&   
             <button className="menu-button" aria-label="Open menu"
             onClick={()=>handleButtonClick()}>
                   <img src={iconMenuImg}
                   className="menu-icon-part"/>      
                </button>
             }
             {!showMenuIcon && 
                <div className="menu-part-with-close-icon">  
                  <button className="menu-button" aria-label="Open menu"
                   onClick={()=>handleButtonClick()}>
                         <img src={iconMenuCloseImg}
                         className="menu-icon-close-part"/>      
                 </button>
                 <div className="links-part-vertical">
                    <p>Home</p>
                    <p>New</p>
                    <p>Popular</p>
                    <p>Trending</p>
                    <p>Categories</p>
                </div>
                 </div>
             }
                <div className="links-part">
                    <p>Home</p>
                    <p>New</p>
                    <p>Popular</p>
                    <p>Trending</p>
                    <p>Categories</p>
                </div>
            </div>
        </header>
    )
}