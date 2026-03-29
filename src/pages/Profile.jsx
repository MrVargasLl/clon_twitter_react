
import "../index.css" 

export const Profile = ({ user }) => {
    return (

        <>
            <div className="profile-container">
                <h2>Perfil</h2>
                {user && <h4>Nombre de usuario: {user.username}</h4>}
                {/* ... contenido de la página ... */}
            </div>
        </>
    )
}
