import { useEffect, useState } from "react";

function ThemeChanger(){
    const [theme, setTheme] = useState({isLight:true})

    const handleTheme =(e)=> {
            setTheme(theme.isLight? {isLight:false}: {isLight:true})
    }


    useEffect(()=>{
        !theme.isLight?document.body.style.background = 'white' :
            document.body.style.background ="black"
        
    },[theme])
    return(
        <>
            <button onClick={(e)=>handleTheme(e)} type="button">{theme.isLight ? " Dark Mode" : "Light Mode"}</button>
        </>
    );
}
export default ThemeChanger;