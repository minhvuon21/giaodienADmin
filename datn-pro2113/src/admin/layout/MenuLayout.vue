<template>
  <div class="admin-layout d-flex">
    <!-- Sidebar -->
    <aside class="sidebar d-flex flex-column p-3 text-white">
      <h5 class="mb-4 text-center fw-bold">ĐĂNG NHẬP QUYỀN ADMIN</h5>
      <ul class="nav flex-column flex-grow-1">
        <!-- Bán hàng -->
        <li class="nav-item mb-2">
          <RouterLink class="nav-link d-flex align-items-center" to="/admin/ban-hang">
            <i class="fas fa-cash-register me-2"></i>Bán hàng
          </RouterLink>
        </li>

        <!-- Sản phẩm -->
        <li class="nav-item mb-2">
          <a class="nav-link d-flex justify-content-between align-items-center" @click="submenuOpen = !submenuOpen">
            <span><i class="fas fa-box me-2"></i>Sản phẩm</span>
            <i class="fas fa-chevron-down ms-1" :class="{'rotate': submenuOpen}"></i>
          </a>
          <ul v-show="submenuOpen" class="nav flex-column ms-3 mt-1">
            <li class="nav-item">
              <RouterLink class="nav-link d-flex align-items-center" to="/admin/san-pham">
                <i class="fas fa-box-open me-2"></i>Sản phẩm
              </RouterLink>
            </li>
            <li class="nav-item">
              <RouterLink class="nav-link d-flex align-items-center" to="/admin/danh-muc">
                <i class="fas fa-list me-2"></i>Danh mục
              </RouterLink>
            </li>
          </ul>
        </li>

        <!-- Các menu khác -->
        <li class="nav-item mb-2">
          <RouterLink class="nav-link d-flex align-items-center" to="/admin/khuyen-mai">
            <i class="fas fa-tags me-2"></i>Khuyến mãi
          </RouterLink>
        </li>
        <li class="nav-item mb-2">
          <RouterLink class="nav-link d-flex align-items-center" to="/admin/voucher">
            <i class="fas fa-ticket-alt me-2"></i>Voucher
          </RouterLink>
        </li>

        <!-- Khách hàng và nhân viên -->
        <li class="nav-item mb-2">
          <RouterLink class="nav-link d-flex align-items-center" to="/admin/khach-hang">
            <i class="fas fa-user me-2"></i>Khách hàng
          </RouterLink>
        </li>
        <li class="nav-item mb-2">
          <RouterLink class="nav-link d-flex align-items-center" to="/admin/nhan-vien">
            <i class="fas fa-users me-2"></i>Nhân viên
          </RouterLink>
        </li>

        <!-- Đăng xuất luôn dưới cùng -->
        <li class="nav-item mt-auto">
          <RouterLink class="nav-link d-flex align-items-center" to="/admin/dang-xuat">
            <i class="fas fa-sign-out-alt me-2"></i>Đăng Xuất
          </RouterLink>
        </li>
      </ul>
    </aside>

    <!-- Nội dung chính -->
    <div class="flex-grow-1 overflow-auto content">
      <slot></slot>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { RouterLink } from 'vue-router'

const submenuOpen = ref(false)
</script>

<style scoped>
.admin-layout {
  display: flex;
  height: 100vh;        /* chiếm full chiều cao viewport */
  width: 100vw;         /* chiếm full chiều rộng viewport */
}

.sidebar {
  width: 250px;
  background-color: #343a40;
  display: flex;
  flex-direction: column;
  height: 100%;
}

.content {
  flex-grow: 1;
  min-height: 100vh;    /* luôn chiếm toàn chiều cao */
  overflow-y: auto;
  background-color: #f8f9fa;  /* bạn có thể đổi màu */
}

.nav-link {
  color: white;
  font-size: 1.1rem;
  padding: 10px 15px;
  border-radius: 6px;
  transition: all 0.3s;
}

.nav-link:hover {
  background-color: rgba(255, 255, 255, 0.1);
  text-decoration: none;
}

i.fas {
  font-size: 1.2rem;
}

.rotate {
  transform: rotate(180deg);
  transition: transform 0.3s;
}
</style>
