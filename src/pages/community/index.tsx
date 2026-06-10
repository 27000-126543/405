import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, ScrollView, RefreshControl } from '@tarojs/components';
import Taro from '@tarojs/taro';
import classnames from 'classnames';
import styles from './index.module.scss';
import PostCard from '@/components/PostCard';
import GroupCard from '@/components/GroupCard';
import { mockPosts, mockGroupBuys } from '@/data/community';
import { Post, GroupBuy } from '@/types/community';

type TabType = 'all' | 'achievement' | 'seed_exchange' | 'group_buy';

const CommunityPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabType>('all');
  const [posts, setPosts] = useState<Post[]>([]);
  const [groupBuys, setGroupBuys] = useState<GroupBuy[]>([]);
  const [refreshing, setRefreshing] = useState(false);

  const loadData = useCallback(() => {
    console.log('[Community] 加载社区数据');
    try {
      setPosts(mockPosts);
      setGroupBuys(mockGroupBuys);
    } catch (error) {
      console.error('[Community] 加载数据失败:', error);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const onRefresh = () => {
    console.log('[Community] 下拉刷新');
    setRefreshing(true);
    setTimeout(() => {
      loadData();
      setRefreshing(false);
    }, 1000);
  };

  const filteredPosts = activeTab === 'all'
    ? posts
    : posts.filter(p => p.type === activeTab);

  const handlePostClick = (post: Post) => {
    console.log('[Community] 点击动态:', post.title);
  };

  const handleGroupClick = (group: GroupBuy) => {
    console.log('[Community] 点击团购:', group.title);
    Taro.navigateTo({ url: `/pages/group-detail/index?id=${group.id}` });
  };

  const handleJoinGroup = (group: GroupBuy) => {
    console.log('[Community] 参团:', group.title);
    Taro.showToast({ title: '参团成功', icon: 'success' });
  };

  const handleCreatePost = () => {
    console.log('[Community] 发布动态');
    Taro.navigateTo({ url: '/pages/post-create/index' });
  };

  const tabs = [
    { key: 'all' as TabType, label: '全部' },
    { key: 'achievement' as TabType, label: '🏆 晒成果' },
    { key: 'seed_exchange' as TabType, label: '🌱 换种子' },
    { key: 'group_buy' as TabType, label: '💰 团购' }
  ];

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

        {activeTab === 'group_buy' ? (
          groupBuys.length > 0 ? (
            groupBuys.map(group => (
              <GroupCard
                key={group.id}
                groupBuy={group}
                onJoin={() => handleJoinGroup(group)}
                onClick={() => handleGroupClick(group)}
              />
            ))
          ) : (
            <View className={styles.emptyState}>
              <Text className={styles.icon}>💰</Text>
              <Text className={styles.text}>暂无团购活动</Text>
            </View>
          )
        ) : (
          filteredPosts.length > 0 ? (
            filteredPosts.map(post => (
              <PostCard
                key={post.id}
                post={post}
                onClick={() => handlePostClick(post)}
              />
            ))
          ) : (
            <View className={styles.emptyState}>
              <Text className={styles.icon}>📝</Text>
              <Text className={styles.text}>暂无动态，快去发布第一条吧～</Text>
            </View>
          )
        )}
      </ScrollView>

      <View className={styles.fab} onClick={handleCreatePost}>
        <Text className={styles.fabIcon}>✏️</Text>
      </View>
    </View>
  );
};

export default CommunityPage;
