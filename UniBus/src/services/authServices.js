export function fakeLogin(email, password) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const user = {
                email: "test@gmail.com",
                password: "12345",
                name:"Geraldo"
            }

            if (email === user.email && password === user.password) {
                resolve({
                    token: "fake-token",
                    user: {
                        name: user.name,
                        email: user.email
                    }
                });
            } else {
                reject("Email ou senha inválidos");
            }
        }, 1000);
    });
}