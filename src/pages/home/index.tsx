import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, ScrollView, Image, Button, RefreshControl } from '@tarojs/components';
import Taro from '@tarojs/taro';
import classnames from 'classnames';
import styles from './index.module.scss';
import ReminderCard from '@/components/ReminderCard';
import PlantCard from '@/components/PlantCard';
import { mockReminders, mockPlants, mockBalconyInfo, mockUser } from '@/data/plants';
import { mockUser as userData } from '@/data/user';
import { Reminder, Plant } from '@/types/plant';

const HomePage: React.FC = () => {
  const [reminders, setReminders] = useState<Reminder[]>([]);
  const [recommendPlants, setRecommendPlants] = useState<Plant[]>([]);
  const [hotPlants, setHotPlants] = useState<Plant[]>([]);
  const [refreshing, setRefreshing] = useState(false);
  const [balconyInfo] = useState(mockBalconyInfo);
  const [user] = useState(userData);

  const directionMap: Record<string, string> = {
    south: '南向',
    east: '东向',
    west: '西向',
    north: '北向'
  };

  const loadData = useCallback(() => {
    console.log('[Home] 加载首页数据');
    try {
      const pendingReminders = mockReminders.filter(r => !r.done);
      setReminders(pendingReminders.slice(0, 3));
      setRecommendPlants(mockPlants.slice(0, 6));
      setHotPlants(mockPlants.slice(0, 4));
    } catch (error) {
      console.error('[Home] 加载数据失败:', error);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const onRefresh = () => {
    console.log('[Home] 下拉刷新');
    setRefreshing(true);
    setTimeout(() => {
      loadData();
      setRefreshing(false);
    }, 1000);
  };

  const handleCompleteReminder = (id: string) => {
    console.log('[Home] 完成养护任务:', id);
    setReminders(prev => prev.filter(r => r.id !== id));
    Taro.showToast({
      title: '已完成',
      icon: 'success'
    });
  };

  const handleBalconyClick = () => {
    console.log('[Home] 点击阳台设置');
    Taro.navigateTo({ url: '/pages/balcony-setting/index' });
  };

  const handleQuickAction = (action: string) => {
    console.log('[Home] 点击快捷功能:', action);
    const urlMap: Record<string, string> = {
      pest: '/pages/pest-diagnosis/index',
      diary: '/pages/garden/index',
      expert: '/pages/expert-booking/index',
      group: '/pages/community/index'
    };
    if (urlMap[action]) {
      Taro.navigateTo({ url: urlMap[action] });
    }
  };

  const handlePlantClick = (plant: Plant) => {
    console.log('[Home] 点击植物:', plant.name);
    Taro.navigateTo({ url: `/pages/plant-recommend/index?id=${plant.id}` });
  };

  const quickActions = [
    { key: 'pest', icon: '🔍', label: '病虫害诊断' },
    { key: 'diary', icon: '📸', label: '成长日记' },
    { key: 'expert', icon: '👨‍🌾', label: '专家预约' },
    { key: 'group', icon: '💰', label: '团购活动' }
  ];

  return (
    <ScrollView
      className={styles.page}
      scrollY
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={onRefresh}
          title="正在刷新..."
        />
      }
    >
      <View className={styles.header}>
        <View className={styles.greeting}>
          <View className={styles.greetingText}>
            <Text className={styles.hello}>早上好</Text>
            <Text className={styles.nickname}>{user.nickname}</Text>
          </View>
          <View className={styles.weather}>
            <Text className={styles.weatherText}>26°C 晴</Text>
            <Text className={styles.season}>🌱 立夏</Text>
          </View>
        </View>
      </View>

      <View className="pageContainer">
        <View className={styles.balconyCard} onClick={handleBalconyClick}>
          <View className={styles.infoItem}>
            <Text className={styles.icon}>📐</Text>
            <Text className={styles.label}>阳台面积</Text>
            <Text className={styles.value}>{balconyInfo.area}㎡</Text>
          </View>
          <View className={styles.infoItem}>
            <Text className={styles.icon}>🧭</Text>
            <Text className={styles.label}>朝向</Text>
            <Text className={styles.value}>{directionMap[balconyInfo.direction]}</Text>
          </View>
          <View className={styles.infoItem}>
            <Text className={styles.icon}>☀️</Text>
            <Text className={styles.label}>光照时长</Text>
            <Text className={styles.value}>{balconyInfo.sunlightHours}h</Text>
          </View>
        </View>

        <View className={styles.section}>
          <View className={styles.sectionHeader}>
            <Text className={styles.sectionTitle}>今日养护</Text>
            <Text
              className={styles.sectionMore}
              onClick={() => Taro.switchTab({ url: '/pages/garden/index' })}
            >
              全部
            </Text>
          </View>
          {reminders.length > 0 ? (
            reminders.map(reminder => (
              <ReminderCard
                key={reminder.id}
                reminder={reminder}
                onComplete={() => handleCompleteReminder(reminder.id)}
              />
            ))
          ) : (
            <View className={styles.reminderEmpty}>
              <Text>🎉 今日暂无养护任务</Text>
            </View>
          )}
        </View>

        <View className={styles.section}>
          <View className={styles.quickActions}>
            {quickActions.map(action => (
              <View
                key={action.key}
                className={styles.actionItem}
                onClick={() => handleQuickAction(action.key)}
              >
                <View className={styles.iconWrapper}>
                  <Text className={styles.icon}>{action.icon}</Text>
                </View>
                <Text className={styles.label}>{action.label}</Text>
              </View>
            ))}
          </View>
        </View>

        <View className={styles.section}>
          <View className={styles.sectionHeader}>
            <Text className={styles.sectionTitle}>为你推荐</Text>
            <Text
              className={styles.sectionMore}
              onClick={() => Taro.navigateTo({ url: '/pages/plant-recommend/index' })}
            >
              更多
            </Text>
          </View>
          <ScrollView className={styles.recommendScroll} scrollX enable-flex>
            {recommendPlants.map(plant => (
              <View
                key={plant.id}
                className={styles.recommendCard}
                onClick={() => handlePlantClick(plant)}
              >
                <Image className={styles.image} src={plant.image} mode="aspectFill" />
                <View className={styles.content}>
                  <Text className={styles.name}>{plant.name}</Text>
                  <View className={styles.tag}>
                    <Text>适合当前季节</Text>
                  </View>
                </View>
              </View>
            ))}
          </ScrollView>
        </View>

        <View className={styles.section}>
          <View className={styles.sectionHeader}>
            <Text className={styles.sectionTitle}>本季热门</Text>
          </View>
          <View className={styles.hotList}>
            {hotPlants.map(plant => (
              <PlantCard
                key={plant.id}
                plant={plant}
                showStatus={false}
                onClick={() => handlePlantClick(plant)}
              />
            ))}
          </View>
        </View>
      </View>
    </ScrollView>
  );
};

export default HomePage;
