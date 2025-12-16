<script setup lang="ts">
const props = defineProps<{ success?: boolean }>();
</script>

<template>
  <div class="card-section result-screen">
    <div :class="['result-icon', props.success ? 'success' : 'error']">
      <span v-if="props.success">✔</span>
      <span v-else>✕</span>
    </div>
    <div v-if="props.success">
      <h3 class="headline">ขอบคุณที่ใช้บริการ</h3>
      <p class="text-sm text-gray-600 max-w-xs">
        ระบบได้รับคำขอของท่านเรียบร้อยแล้วและจะดำเนินการตามขั้นตอนต่อไป โปรดตรวจสอบอีเมลหรือกล่องจดหมายขยะ
        หากไม่ได้รับข้อความยืนยันภายในไม่กี่นาที
      </p>
    </div>
    <div v-else>
      <h3 class="headline">ไม่พบข้อมูลที่ระบุ</h3>
      <p class="text-sm text-gray-600 max-w-xs">
        ขออภัย! ไม่พบข้อมูลที่คุณต้องการเนื่องจากไม่พบหมายเลขที่ท่านระบุ กรุณากลับไปแก้ไขข้อมูลให้ครบถ้วนและลองอีกครั้ง
      </p>
    </div>
    <UButton v-if="!props.success" color="red" size="lg" label="ย้อนกลับ" to="/" />
  </div>
</template>
