import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, ScrollView, Button, RefreshControl } from '@tarojs/components';
import Taro from '@tarojs/taro';
import classnames from 'classnames';
import styles from './index.module.scss';
import PlantCard from '@/components/PlantCard';
import ReminderCard from '@/components/ReminderCard';
import DiaryItem from '@/components/DiaryItem';
import { mockUserPlants, mockReminders } from '@/data/plants';
import { UserPlant, Reminder, Diary } from '@/types/plant';

type TabType = 'plants' | 'tasks' | 'diary';
type FilterStatus = 'all' | 'growing' | 'harvested' | 'died';

const GardenPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabType>('plants');
  const [filterStatus, setFilterStatus] = useState<FilterStatus>('all');
  const [userPlants, setUserPlants] = useState<UserPlant[]>([]);
  const [reminders, setReminders] = useState<Reminder[]>([]);
  const [diaries, setDiaries] = useState<Diary[]>([]);
  const [refreshing, setRefreshing] = useState(false);

  const loadData = useCallback(() => {
    console.log('[Garden] 加载种植数据');
    try {
      setUserPlants(mockUserPlants);
      setReminders(mockReminders);
      const allDiaries = mockUserPlants.flatMap(p => p.diaries).sort(
        (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
      );
      setDiaries(allDiaries);
    } catch (error) {
      console.error('[Garden] 加载数据失败:', error);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const onRefresh = () => {
    console.log('[Garden] 下拉刷新');
    setRefreshing(true);
    setTimeout(() => {
      loadData();
      setRefreshing(false);
    }, 1000);
  };

  const filteredPlants = filterStatus === 'all'
    ? userPlants
    : userPlants.filter(p => p.status === filterStatus);

  const handlePlantClick = (plant: UserPlant) => {
    console.log('[Garden] 点击植物:', plant.nickname);
    Taro.navigateTo({ url: `/pages/plant-detail/index?id=${plant.id}` });
  };

  const handleCompleteReminder = (id: string) => {
    console.log('[Garden] 完成任务:', id);
    setReminders(prev => prev.map(r => r.id === id ? { ...r, done: true } : r));
    Taro.showToast({ title: '已完成', icon: 'success' });
  };

  const handleAddPlant = () => {
    console.log('[Garden] 添加新植物');
    Taro.navigateTo({ url: '/pages/plant-recommend/index' });
  };

  const tabs = [
    { key: 'plants' as TabType, label: '我的植物' },
    { key: 'tasks' as TabType, label: '养护任务' },
    { key: 'diary' as TabType, label: '成长日记' }
  ];

  const statusFilters = [
    { key: 'all' as FilterStatus, label: '全部' },
    { key: 'growing' as FilterStatus, label: '生长中' },
    { key: 'harvested' as FilterStatus, label: '已收获' },
    { key: 'died' as FilterStatus, label: '已枯萎' }
  ];

  const pendingReminders = reminders.filter(r => !r.done);
  const completedReminders = reminders.filter(r => r.done);

  return (
    <View className="pageContainer">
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
        <View className={styles.tabs}>
          {tabs.map(tab => (
            <View
              key={tab.key}
              className={classnames(styles.tabItem, activeTab === tab.key && styles.active)}
              onClick={() => setActiveTab(tab.key)}
            >
              <Text>{tab.label}</Text>
            </View>
          ))}
        </View>

        {activeTab === 'plants' && (
          <>
            <ScrollView className={styles.filterScroll} scrollX enable-flex>
              {statusFilters.map(filter => (
                <View
                  key={filter.key}
                  className={classnames(styles.filterItem, filterStatus === filter.key && styles.active)}
                  onClick={() => setFilterStatus(filter.key)}
                >
                  <Text>{filter.label} ({filter.key === 'all' ? userPlants.length : userPlants.filter(p => p.status === filter.key).length})</Text>
                </View>
              ))}
            </ScrollView>

            {filteredPlants.length > 0 ? (
              filteredPlants.map(plant => (
                <PlantCard
                  key={plant.id}
                  plant={plant}
                  onClick={() => handlePlantClick(plant)}
                />
              ))
            ) : (
              <View className={styles.emptyState}>
                <Text className={styles.icon}>🌱</Text>
                <Text className={styles.text}>还没有种植的植物，快去添加吧～</Text>
              </View>
            )}
          </>
        )}

        {activeTab === 'tasks' && (
          <>
            {pendingReminders.length > 0 && (
              <>
                <Text className={styles.taskDate}>待完成</Text>
                {pendingReminders.map(reminder => (
                  <ReminderCard
                    key={reminder.id}
                    reminder={reminder}
                    onComplete={() => handleCompleteReminder(reminder.id)}
                  />
                ))}
              </>
            )}

            {completedReminders.length > 0 && (
              <>
                <Text className={styles.taskDate} style={{ marginTop: pendingReminders.length > 0 ? '$spacing-lg' : 0 }}>已完成</Text>
                {completedReminders.map(reminder => (
                  <ReminderCard
                    key={reminder.id}
                    reminder={reminder}
                  />
                ))}
              </>
            )}

            {reminders.length === 0 && (
              <View className={styles.emptyState}>
                <Text className={styles.icon}>✅</Text>
                <Text className={styles.text}>暂无养护任务</Text>
              </View>
            )}
          </>
        )}

        {activeTab === 'diary' && (
          <View className={styles.diaryList}>
            {diaries.length > 0 ? (
              diaries.map(diary => (
                <DiaryItem key={diary.id} diary={diary} />
              ))
            ) : (
              <View className={styles.emptyState}>
                <Text className={styles.icon}>📝</Text>
                <Text className={styles.text}>还没有成长记录，快去记录吧～</Text>
              </View>
            )}
          </View>
        )}
      </ScrollView>

      <View className={styles.fab} onClick={handleAddPlant}>
        <Text className={styles.fabIcon}>+</Text>
      </View>
    </View>
  );
};

export default GardenPage;
