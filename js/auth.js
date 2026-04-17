function checkAuth() {
    const email = localStorage.getItem("email");
    if (!email) {
        window.location.href = "user.html";
        return false;
    }
    return true;
}
