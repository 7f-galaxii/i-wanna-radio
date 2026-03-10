const themeSelect = document.getElementById('theme-selector');
const bg = document.getElementById("bgdiv");

function resetBG() {
    bg.style.setProperty("--background-image", "url(\"images/guytile.png\")");
    bg.style.setProperty("animation", "none");
    bg.style.setProperty("background-position", "0 0");
    bg.style.setProperty("background-size", "auto");
    bg.style.setProperty("border-image", "none");
    bg.style.setProperty("border-image-source", "none");
    bg.style.setProperty("border-image-width","64px");
    bg.style.setProperty("border-image-slice","64");
    bg.style.setProperty("border-image-repeat","round");
    
    if (bg.hasChildNodes()) {
        let children = bg.childNodes;
        for (const node of children) {
            bg.removeChild(node);
        }
    }
}

function changeTheme() {
    let theme = themeSelect.value;
    localStorage.setItem('theme', theme);    
    resetBG();
    switch (theme) {
        case "guyrock":
            bg.style.setProperty("border-image-source", "url(\"images/grassborder.png\")");
            break;
        case "k3":
            bg.style.setProperty("--background-image", "url(\"images/k3grid.png\")");
            bg.style.setProperty("animation", "k3grid-movement 1s linear infinite");
            bg.style.setProperty("background-size", "128px");
            break;
        case "metal":
            bg.style.setProperty("--background-image", "url(\"images/megaman.png\")");
            bg.style.setProperty("border-image-source", "url(\"images/metal.png\")");
            break;
        case "miku":
            bg.style.setProperty("--background-image", "#fff");
            bg.style.setProperty("border-image-source", "url(\"images/metal.png\")");
            let miku = new Image();
            bg.appendChild(miku);
            miku.src = "images/miku.png";
            miku.style.setProperty("position","absolute");
            miku.style.setProperty("right","0");
            miku.style.setProperty("bottom","0");
            miku.style.setProperty("height","70%");
            break;
        case "castle":
            bg.style.setProperty("--background-image", "url(\"images/castle.png\")");
            bg.style.setProperty("border-image-source", "url(\"images/castle-border.png\")");
            let guywindow = new Image();
            bg.appendChild(guywindow);
            guywindow.src = "images/guy-window.png";
            guywindow.style.setProperty("height","70%");
            guywindow.style.setProperty("filter","brightness(0.7)");
            break;
        case "delfruit":
            bg.style.setProperty("--background-image","url(\"images/delfruit_bg.png\")");
            break;
        default:
            // we really shouldn't end up here
            themeSelect.value = "guyrock";
            changeTheme(); // my theme kinda like fucked with
            break;
    }
}

themeSelect.value = localStorage.getItem('theme') ?? 'guyrock';
themeSelect.addEventListener('change', changeTheme)

changeTheme();
