function ImgWebComponent(){
    return(
        <div className="img-web-part">
           <picture>
            <source
                media="(min-width: 1000px)"
                srcSet="./assets/images/image-web-3-desktop.jpg"
            />

            <img
                src="./assets/images/image-web-3-mobile.jpg"
                alt="Retro gaming console"
                className="web-image"
            />
        </picture> 
        </div>
    )
}