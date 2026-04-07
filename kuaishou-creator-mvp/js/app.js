// 切换页面
function switchPage(pageId) {
  const pages = document.querySelectorAll('.page');
  const tabs = document.querySelectorAll('.tab');

  pages.forEach(p => p.classList.remove('active'));
  tabs.forEach(t => t.classList.remove('active'));

  document.getElementById(`page-${pageId}`).classList.add('active');
  document.querySelector(`[data-page="${pageId}"]`).classList.add('active');
}

// 绑定导航点击
document.querySelectorAll('.tab').forEach(tab => {
  tab.addEventListener('click', () => {
    const page = tab.dataset.page;
    switchPage(page);
  });
});

// 默认显示首页
switchPage('home');

// 加载完成隐藏动画 仅5行
window.addEventListener('load', () => {
  // 等待所有接口数据加载+页面渲染完成，延迟200ms更丝滑
  setTimeout(() => {
    document.getElementById('loader').style.display = 'none';
  }, 200);
});