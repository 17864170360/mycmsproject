import { getInfo } from "@/api/login";

// 判断是否超级管理员或管理员
export function getIsAdmin() {
    return getInfo().then(res => {
        for (let i in res.roles) {
            if (res.roles[i] === "admin" || res.roles[i] === "record_admin") {
                return true;
            }
        }
        return false;
    });
}