export default defineAppConfig({
  pages: [
    'pages/home/index',
    'pages/garden/index',
    'pages/community/index',
    'pages/mine/index',
    'pages/balcony-setting/index',
    'pages/plant-recommend/index',
    'pages/plant-detail/index',
    'pages/pest-diagnosis/index',
    'pages/post-create/index',
    'pages/group-detail/index',
    'pages/expert-booking/index',
    'pages/member-center/index',
    'pages/admin-dashboard/index',
    'pages/report-center/index'
  ],
  window: {
    backgroundTextStyle: 'light',
    navigationBarBackgroundColor: '#4CAF50',
    navigationBarTitleText: '阳台园艺',
    navigationBarTextStyle: 'white',
    backgroundColor: '#F1F8E9'
  },
  tabBar: {
    color: '#9E9E9E',
    selectedColor: '#4CAF50',
    backgroundColor: '#ffffff',
    borderStyle: 'white',
    list: [
      {
        pagePath: 'pages/home/index',
        text: '首页'
      },
      {
        pagePath: 'pages/garden/index',
        text: '种植'
      },
      {
        pagePath: 'pages/community/index',
        text: '社区'
      },
      {
        pagePath: 'pages/mine/index',
        text: '我的'
      }
    ]
  }
})
