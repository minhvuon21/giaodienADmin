
import DanhMuc from "../views/danhmuc/DanhMuc.vue"

const danhMucRouter = {
  path: 'danh-muc',       // note: không có '/' đầu, vì là child của /admin
  name: 'DanhMucHome',
  component: DanhMuc
}

export default danhMucRouter