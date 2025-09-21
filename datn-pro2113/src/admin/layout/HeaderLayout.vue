<script setup>
import { ref } from "vue";

// Thông tin user
const username = "Hoàng Minh Vượn";
const quen = "ADMIN";

// Import ảnh avatar mặc định
import defaultAvatar from '@/admin/assets/img/hinh-nen-ronaldo-1.jpg'

// Dùng ảnh đó làm avatar
const avatar = ref(defaultAvatar);
</script>

<template>
  <header class="d-flex justify-content-between align-items-center px-4 border-bottom header">
    <!-- Logo bên trái -->
    <div class="logo">
      <img src="@/admin/assets/logo/logo2.png" alt="Shop Logo" />
    </div>

    <!-- Thông tin user bên phải -->
    <RouterLink to="/admin/thong-tin-ca-nhan" class="d-flex align-items-center user-info text-white">
      <div class="me-2 text-end">
        <div>Xin chào, <strong>{{ username }}</strong></div>
        <div class="role">{{ quen }}</div>
      </div>
      <img :src="avatar" alt="Avatar" class="rounded-circle avatar" />
    </RouterLink>
  </header>
</template>

<style scoped>
.header {
  height: 60px;
  background-color: #320fe0; /* màu theme */
}

.logo img {
  max-height: 50px;
}

.user-info {
  text-decoration: none;
  cursor: pointer;
}

/* Avatar */
.avatar {
  height: 40px;
  width: 40px;
}

/* Vai trò */
.role {
  font-size: 0.85rem;
  opacity: 0.85;
}

/* Hover hiệu ứng nhẹ */
.user-info:hover .role,
.user-info:hover strong {
  color: #fff7; /* sáng hơn khi hover */
}
</style>
