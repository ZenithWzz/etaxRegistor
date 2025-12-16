<script setup lang="ts">
const emit = defineEmits(['next']);
const consent = ref(false);
const policy = ref(false);
const captcha = ref(false);

const canSubmit = computed(() => consent.value && policy.value && captcha.value);
</script>

<template>
  <div class="card-section">
    <div class="scroll-box">
      <h3 class="text-sm font-semibold mb-1">Etaxwise</h3>
      <p class="text-xs text-gray-500 mb-2">ทดสอบ Lorem ipsum dolor sit amet.</p>
      <p class="text-xs text-gray-600 mb-2">
        ขออภัยที่โทรความร่วมมือของท่านโดยทางเราได้ส่งรายละเอียดมาให้ท่านพิจารณาแล้ว
        หวังว่าทางท่านจะเข้าใจข้อกำหนดของเรา
      </p>
      <p class="text-xs text-gray-600 mb-2">ดินเสนียน ที่น่าอยู่ร่วม อยู่สบาย ไม่แพง</p>
      <p class="text-xs text-gray-600 mb-2">
        เชื่อมต่อ จินลาด ชั้นคุณภาพ แนะนำเช้าเย็น เชื่อมยศฯ ถนนให้บริการ ใกล้สถานีรถไฟฟ้าหนัก
      </p>
      <p class="text-xs text-gray-600">ดอนเพรช ดอนเมือง หลักสี่</p>
    </div>

    <div class="policy-actions">
      <UCheckbox v-model="consent" label="ยินยอม" size="lg" color="red" />
      <UCheckbox
        v-model="policy"
        label="นโยบายความเป็นส่วนตัว"
        size="lg"
        color="red"
      />
      <div class="captcha-box">
        <div class="flex items-center gap-2">
          <UCheckbox v-model="captcha" size="lg" color="red" aria-label="captcha" />
          <span class="text-sm">I'm not a robot</span>
        </div>
        <div class="text-xs text-gray-500">reCAPTCHA</div>
      </div>
      <UButton
        block
        size="lg"
        color="red"
        :disabled="!canSubmit"
        label="ยืนยัน"
        @click="emit('next')"
      />
    </div>
  </div>
</template>
