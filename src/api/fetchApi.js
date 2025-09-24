import axios from "axios"

async function getUsers() {
    try {
        const res = await axios.get("https://jsonplaceholder.typicode.com/users"); // đây là API đường link đó 
        console.log(res.data);
        return res.data;
    } catch(e) {
        console.error(e);
        alert("Failed to fetch" + e);
        return [];
    }
}
// axios.get là dùng phương thức get lấy dữ liệu từ api kia
// có thể test bằng post man

export default getUsers;