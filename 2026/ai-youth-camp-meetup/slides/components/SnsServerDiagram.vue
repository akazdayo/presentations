<template>
  <figure class="diagram">
    <figcaption class="server-label">サーバー</figcaption>
    <div class="server" aria-hidden="true">
      <div v-for="shelf in 3" :key="shelf" class="server-shelf"></div>
    </div>

    <div class="connections" aria-hidden="true">
      <div class="arrow arrow-left"></div>
      <div class="arrow arrow-center"></div>
      <div class="arrow arrow-right"></div>
    </div>

    <div class="people" aria-hidden="true">
      <div v-for="person in 3" :key="person" class="person">
        <div class="head"></div>
        <div class="shoulders"></div>
      </div>
    </div>
  </figure>
</template>

<style scoped>
.diagram {
  margin: 0;
  color: #1766b3;
  text-align: center;
}

.server-label {
  margin-bottom: 10px;
  font-size: 24px;
  font-weight: 700;
}

.server {
  display: grid;
  gap: 5px;
  width: 120px;
  margin: 0 auto;
}

.server-shelf {
  display: flex;
  align-items: center;
  height: 22px;
  padding-left: 10px;
  border: 2px solid;
  border-radius: 5px;
}

.server-shelf::before {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background-color: currentColor;
  content: "";
}

.connections {
  position: relative;
  height: 106px;
}

.arrow {
  position: absolute;
  top: 10px;
  width: 2px;
  height: 85px;
  background-color: currentColor;
  transform-origin: top center;
}

.arrow::after {
  position: absolute;
  bottom: 0;
  left: 50%;
  width: 10px;
  height: 10px;
  border-right: 2px solid;
  border-bottom: 2px solid;
  content: "";
  transform: translateX(-50%) rotate(45deg);
}

.arrow-left {
  left: calc(50% - 37px);
  height: 132px;
  transform: rotate(50deg);
}

.arrow-center {
  left: 50%;
}

.arrow-right {
  left: calc(50% + 37px);
  height: 132px;
  transform: rotate(-50deg);
}

.people {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  justify-items: center;
}

.person {
  display: grid;
  justify-items: center;
  gap: 5px;
}

.head {
  width: 38px;
  height: 38px;
  border: 2px solid;
  border-radius: 50%;
}

.shoulders {
  width: 74px;
  height: 39px;
  border: 2px solid;
  border-radius: 36px 36px 5px 5px;
}
</style>
