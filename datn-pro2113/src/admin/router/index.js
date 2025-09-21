 import FomAdmin from "../layout/FomAdmin.vue"
import HomeAdmin from "../views/HomeAdmin.vue"
import banHangRouter from "./BanHang"
import danhMucRouter from "./DanhMuc"
import khachHangRouter from "./KhachHang"
import khuyenMaiRouter from "./khuyanMai"
import nhanVienRouter from "./NhanVien"
import sanPhamRouter from "./SanPham"
import caNhanRouter from "./ThongTinCaNhan"
import voucherRouter from "./Vouvher"

// Tổng hơp cá router cua admin

const AdminRouter = {
    path: '/admin',
    component: FomAdmin,
    children:[
        {
      path: '', // để sau nay cho thêm sửa xóa
      name: 'HomeAdmin',
      component: HomeAdmin
        } ,
        banHangRouter,
        danhMucRouter,
        khachHangRouter,
        khuyenMaiRouter,
        nhanVienRouter,
        caNhanRouter,
        sanPhamRouter,
        voucherRouter
    ] 
}
export default AdminRouter 
