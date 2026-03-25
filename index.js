particlesJS('particle-container', {
    particles: {
      number: {
        value: 80, // 颗粒数量
      },
      opacity: {
        random: true, // 随机透明度
      },
      size: {
        value: 3, // 颗粒大小
        random: true, // 随机大小
      },
      line_linked: {
        enable: true, // 启用颗粒连线
        distance: 130, // 多少距离会出现连线
        color: '#fff', // 线的颜色
        opacity: 0.4, // 线的透明度
        width: 1, // 线宽
      },
      move: {
        enable: true, // 启用颗粒移动
        speed: 8, // 移动速度
        direction: 'none', // 移动方向
        straight: false, // 是否是直线移动
      },
    },
    interactivity: {
      detect_on: "canvas", // 关键配置，确保交互在canvas上生效
      // 交互
      events: {
        onhover: {
          // 鼠标悬停
          enable: true, // 启用事件
          mode: 'grab', // 模式: 抓取
        },
        onclick: {
          // 鼠标点击
          enable: true, // 启用事件
          mode: 'push', // 模式: 新增颗粒
        },
        resize: true, // 监听画布尺寸改变
      },
      modes: {
        // 模式配置
        grab: {
          // 抓取模式
          distance: 300, // 抓取距离
          line_linked: {
            opacity: 0.8, // 抓取线的透明度
          },
        },
        push: {
          // 新增模式
          particles_nb: 2, // 新增数量
        },
      },
    },
    retina_detect: true, // 启用高分屏适配
  });

document.addEventListener('DOMContentLoaded', function() {
  const themeToggle = document.getElementById('theme-toggle');
  const themeIcon = document.getElementById('theme-icon');
  let isNight = localStorage.getItem('isNight') !== '0';

  function applyTheme() {
    const canvas = document.querySelector('#particle-container canvas');
    if (isNight) {
      themeIcon.src = 'myweb/images/太阳1_sun-one.png';
      if (canvas) {
        canvas.style.background = '#232326';
      } else {
        document.body.style.background = '#232326';
      }
    } else {
      themeIcon.src = 'myweb/images/月亮_moon.png';
      if (canvas) {
        canvas.style.background = '#2C5282';
      } else {
        document.body.style.background = '#2C5282';
      }
    }
  }
  applyTheme();

  themeToggle.onclick = function() {
    isNight = !isNight;
    localStorage.setItem('isNight', isNight ? '1' : '0');
    applyTheme();
  };
});
