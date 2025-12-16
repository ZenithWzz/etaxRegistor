<script setup lang="ts">
const step = ref(1);
const status = ref<'idle' | 'success' | 'error'>('idle');

const goNext = () => {
  if (step.value < 3) {
    step.value += 1;
  } else {
    status.value = 'success';
  }
};

const goBack = () => {
  step.value = Math.max(1, step.value - 1);
};

const reset = () => {
  step.value = 1;
  status.value = 'idle';
};
</script>

<template>
  <div>
    <header class="mb-3">
      <div class="logo-row">
        <img src="https://cdn.jsdelivr.net/gh/twitter/twemoji@14.0.2/assets/svg/1f4e3.svg" alt="horn" />
        <span class="font-bold text-lg">SMSMKT</span>
        <span class="text-xs text-gray-400">by Clicknext</span>
      </div>
      <p class="subtext">ETAX-CPT-23-01 Policy</p>
    </header>

    <StepIndicator :current="status === 'idle' ? step : 3" />

    <h2 class="headline text-base">แบบฟอร์มแจ้งขอใบกำกับภาษีเต็มรูปแบบ</h2>
    <p class="subtext">บริษัท คลิกเนตซ์ จำกัด</p>

    <template v-if="status === 'idle'">
      <ConsentStep v-if="step === 1" @next="goNext" />
      <InfoStep v-else-if="step === 2" @back="goBack" @next="goNext" />
      <div v-else class="card-section result-screen">
        <div class="result-icon success">
          <span>✔</span>
        </div>
        <h3 class="headline">กรอกข้อมูลสมบูรณ์</h3>
        <p class="text-sm text-gray-600 max-w-xs">
          ระบบได้รับข้อมูลครบถ้วนแล้ว กดตรวจสอบข้อมูลและส่งเพื่อบันทึกการขอใบกำกับภาษีได้ทันที
        </p>
        <UButton color="red" size="lg" label="ตรวจสอบข้อมูลและส่ง" @click="status = 'success'" />
      </div>
    </template>

    <ResultStep v-else-if="status === 'success'" :success="true" />
    <ResultStep v-else :success="false" />

    <div class="bottom-nav" v-if="status !== 'success'">
      <button class="bottom-pill" type="button" @click="reset">etaxwise.com</button>
    </div>
  </div>
</template>
