export default function Dashboard(){
    const token = localStorage.getItem("token");

    if (!token){
        return <p>You must login first!</p> //Simple protection
    }

    return(
        <div>
            <h2>Welcome to the Dashboard</h2>
            <p>You have succesfully logged in!</p>
        </div>
    );
}