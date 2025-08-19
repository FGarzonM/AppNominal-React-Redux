import { types } from "../types/types";
import { auth, googleAuthProvider } from "../firebase/confing-firebase";
import { createUserWithEmailAndPassword, signInWithPopup, updateProfile, signInWithEmailAndPassword, signOut } from "firebase/auth";


export const googleLogin = () => {
    return (dispatch) => {
        signInWithPopup(auth, googleAuthProvider)
            .then(({ user }) => {
                dispatch(login(user.uid, user.displayName));
            })
            .catch(error => {
                console.error("Error en login con Google:", error);
            });
    };
};

export const emailAndPasswordLogin = (email, password) => {
    return async (dispatch) => {
        try {
            // Intentar registrar
            const { user } = await createUserWithEmailAndPassword(auth, email, password);
            console.log("Usuario registrado:", user);
            // Aquí podrías hacer dispatch(login(user.uid, user.displayName))
        } catch (error) {
            if (error.code === "auth/email-already-in-use") {
                // Si ya existe, iniciar sesión
                try {
                    const { user } = await signInWithEmailAndPassword(auth, email, password);
                    dispatch(login(user.uid, user.displayName))
                } catch (loginError) {
                    console.error("Error al iniciar sesión:", loginError);
                }
            } else {
                console.error("Error al registrar:", error);
            }
        }
    };
};


export const register = (email, password, userName) => {
    return (dispatch) => {
        createUserWithEmailAndPassword(auth, email, password)
            .then(async ({ user }) => {

                await updateProfile(user, { displayName: userName });

                dispatch(login(user.uid, user.displayName))

            }).catch((error) => {
                if (error.code === "auth/email-already-in-use") {
                    console.error("Este correo ya está en uso.");
                } else {
                    console.error("Error al registrar:", error);
                }
            });
    }
}


export const login = (uid, displayName) => ({
    type: types.login,
    payload: {
        uid,
        displayName,
    },
});


export const logout = () => {
    return async (dispatch) => {
        await signOut(auth)
        dispatch({
            type: types.logout
        })
    }
};