<script setup lang="ts">
const emit = defineEmits(['back', 'next']);

interface FormState {
  category: string;
  title: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  idNumber: string;
}

const form = reactive<FormState>({
  category: 'บุคคลทั่วไป',
  title: 'นาย',
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  idNumber: ''
});

const ready = computed(
  () =>
    form.firstName.trim() &&
    form.lastName.trim() &&
    form.email.trim() &&
    form.phone.trim() &&
    form.idNumber.trim()
);
</script>

<template>
  <div class="card-section">
    <div class="form-grid">
      <div>
        <label class="form-label">ประเภทผู้เสียภาษี</label>
        <USelect v-model="form.category" :options="['บุคคลทั่วไป', 'นิติบุคคล']" color="red" />
      </div>

      <div>
        <label class="form-label">คำนำหน้าชื่อ</label>
        <USelect v-model="form.title" :options="['นาย', 'นางสาว', 'บริษัท']" color="red" />
      </div>

      <div>
        <label class="form-label">กรุณาระบุชื่อ *</label>
        <UInput v-model="form.firstName" placeholder="กรุณาระบุชื่อ" size="lg" color="red" />
      </div>

      <div>
        <label class="form-label">กรุณาระบุนามสกุล *</label>
        <UInput v-model="form.lastName" placeholder="กรุณาระบุนามสกุล" size="lg" color="red" />
      </div>

      <div>
        <label class="form-label">กรุณาอีเมล *</label>
        <UInput v-model="form.email" placeholder="กรุณาอีเมล" size="lg" color="red" />
      </div>

      <div>
        <label class="form-label">เบอร์โทร</label>
        <UInput v-model="form.phone" placeholder="กรุณาระบุเบอร์โทร" size="lg" color="red" />
      </div>

      <div>
        <label class="form-label">กรุณาระบุเลขบัตรประชาชน</label>
        <UInput v-model="form.idNumber" placeholder="กรุณาระบุเลขบัตรประชาชน" size="lg" color="red" />
        <p class="form-helper">เลขบัตรประชาชน 13 หลัก</p>
      </div>

      <div class="notice-box">
        <p class="font-semibold mb-1">แจ้งเตือน</p>
        <p>
          กรุณาตรวจสอบการกรอกข้อมูลให้ถูกต้อง เนื่องจากการแก้ไขข้อมูล (Edit) จะไม่สามารถทําได้
          จนกว่าข้อมูลจะไม่สมบูรณ์ตามรายละเอียดที่ท่านกรอกไว้ครับ
        </p>
      </div>
    </div>

    <div class="step-footer">
      <UButton block size="lg" color="gray" label="ย้อนกลับ" @click="emit('back')" />
      <UButton block size="lg" color="red" :disabled="!ready" label="ต่อไป" @click="emit('next')" />
    </div>
  </div>
</template>
