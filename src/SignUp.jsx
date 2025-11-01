import { useState } from "react";

function SignUp(){
    /*const [username, setUsername] = useState('')
    const [password, setPassword] = useState("********")
    const [toggle, setToggle] = useState(true)
    const [userAge, setUserAge] = useState()
    const [email, setEmail] = useState()


    const handleUsername =(e)=>setUsername(e.target.value);
    const handlePassword =(e)=>setPassword(e.target.value);
    const handleToggle =(e)=>setToggle(e.target.value)
    const handleUserAge =(e)=> setUserAge(e.target.value)
    const handleEmail =(e)=>setEmail(e.target.value);
*/
    const [profile, editProfile] = useState({
        username: "Emmanuel",
        email: "123@gmail.com",
        userAge: 13,
        password: "12345689gjd",
        toggle: false
    })
    const [updatedProfile, setupdatedProfile] = useState({})

    const handleUsername =(e)=> editProfile( prevProfile => ({...prevProfile, username: e.target.value }))
    
    const handleEmail =(e)=> editProfile( prevProfile => ({...prevProfile, email: e.target.value }))
    
    const handlePassword =(e)=> editProfile( prevProfile => ({...prevProfile, password: e.target.value }))
    
    const handleUserAge =(e)=> editProfile( prevProfile => ({...prevProfile, userAge: e.target.value }))

    const handleToggle=(e)=> editProfile( prevProfile => ({...prevProfile, toggle: e.target.checked }))
    
    
    const handleSubmit=()=>{
        setupdatedProfile(profile)
    }
    
    return(
        <>
            <form>
                <label>Username</label><br/>
               
                <input type="text" onChange={handleUsername} value={profile.username} placeholder="e.g John Doe"/>
                <br/> <br />
                
                <label>E-Mail</label><br/>
                <input type="text" onChange={handleEmail} value={profile.email} placeholder="e.g 123@yahoo.com"/>
                <br/> <br />
                
                <label>Reset Password</label>
                 <br/>
                <input type="password" onChange={handlePassword} value={profile.password} placeholder="Create Password"/>
                <br/> <br />
                 <label>Reset Age</label><br/>
                <input type="text" onChange={handleUserAge} value={profile.userAge} placeholder="Enter your Age"/>
                <br/> 
                <br/>
                <input type="checkbox"   checked={profile.toggle} onChange={handleToggle}/> Are you are a Student <br/>
                <button type="button" onClick={handleSubmit}>Submit</button>
            </form>


            <div className="display" >
                <p>Username: {updatedProfile.username}</p>
                <p>Student: {updatedProfile.toggle? "No":"Yes"}</p>
            </div>
        </>
    );
}

export default SignUp;