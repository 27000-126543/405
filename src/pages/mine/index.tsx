import React, { useState, useEffect } from 'react';
import { View, Text, Image, ScrollView } from '@tarojs/components';
import Taro from '@tarojs/taro';
import styles from './index.module.scss';
import MemberLevel from '@/components/MemberLevel';
import { mockUser, mockMemberLevels } from '@/data/user';
import { mockUserPlants } from '@/data/plants';

const MinePage: React.FC = () => {
  const [user] = useState(mockUser);
  const [memberLevel] = useState(mockMemberLevels.find(l => l.level === user.level) || mockMemberLevels[0]);

  useEffect(() => {
    console.log('[Mine] 加载个人中心数据');
  }, []);

  const handleMenuClick = (key: string) => {
    console.log('[Mine] 点击菜单:', key);
    const urlMap: Record<string, string> = {
      member: '/pages/member-center/index',
      expert: '/pages/expert-booking/index',
      orders: '/pages/group-detail/index',
      balcony: '/pages/balcony-setting/index',
      pest: '/pages/pest-diagnosis/index',
      admin: '/pages/admin-dashboard/index',
      report: '/pages/report-center/index',
      settings: '/pages/balcony-setting/index'
    };
    if (urlMap[key]) {
      Taro.navigateTo({ url: urlMap[key] });
    }
  };

  const menuGroups = [
    {
      title: '会员服务',
      items: [
        { key: 'member', icon: '👑', text: '会员中心', badge: null },
        { key: 'expert', icon: '👨‍🌾', text: '专家预约', badge: null },
        { key: 'orders', icon: '📦', text: '我的订单', badge: '2' }
      ]
    },
    {
      title: '种植管理',
      items: [
        { key: 'balcony', icon: '🏠', text: '阳台设置', badge: null },
        { key: 'pest', icon: '🔍', text: '病虫害记录', badge: null }
      ]
    }
  ];

  if (user.isAdmin) {
    menuGroups.push({
      title: '管理员',
      items: [
        { key: 'admin', icon: '📊', text: '数据看板', badge: null },
        { key: 'report', icon: '📈', text: '报表中心', badge: null }
      ]
    });
  }

  menuGroups.push({
    title: '其他',
    items: [
      { key: 'settings', icon: '⚙️', text: '设置', badge: null }
    ]
  });

  return (
    <ScrollView className={styles.page} scrollY>
      <View className={styles.header}>
        <View className={styles.userInfo}>
          <Image className={styles.avatar} src={user.avatar} mode="aspectFill" />
          <View className={styles.userDetail}>
            <Text className={styles.nickname}>{user.nickname}</Text>
            <Text className={styles.city}>📍 {user.city}</Text>
            <View className={styles.memberBadge}>
              <Text>{user.levelName} · Lv.{user.level}</Text>
            </View>
          </View>
        </View>
      </View>

      <View className={styles.content}>
        <MemberLevel
          level={user.level}
          levelName={user.levelName}
          experience={user.experience}
          nextLevelExp={user.nextLevelExp}
          color={memberLevel.color}
        />

        <View className={styles.statsCard}>
          <View className={styles.statItem}>
            <Text className={styles.number}>{user.plantCount}</Text>
            <Text className={styles.label}>种植品种</Text>
          </View>
          <View className={styles.statItem}>
            <Text className={styles.number}>{user.postCount}</Text>
            <Text className={styles.label}>发布动态</Text>
          </View>
          <View className={styles.statItem}>
            <Text className={styles.number}>{mockUserPlants.filter(p => p.status === 'harvested').length}</Text>
            <Text className={styles.label}>收获次数</Text>
          </View>
        </View>

        {menuGroups.map((group, groupIndex) => (
          <View key={groupIndex} className={styles.menuGroup}>
            <Text className={styles.groupTitle}>{group.title}</Text>
            {group.items.map(item => (
              <View
                key={item.key}
                className={styles.menuItem}
                onClick={() => handleMenuClick(item.key)}
              >
                <Text className={styles.icon}>{item.icon}</Text>
                <Text className={styles.text}>{item.text}</Text>
                {item.badge && <Text className={styles.badge}>{item.badge}</Text>}
                <Text className={styles.arrow}>›</Text>
              </View>
            ))}
          </View>
        ))}
      </View>
    </ScrollView>
  );
};

export default MinePage;
