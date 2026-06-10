import React from 'react';
import { View, Text, ScrollView } from '@tarojs/components';
import styles from './index.module.scss';

const AdminDashboardPage: React.FC = () => {
  return (
    <ScrollView className={styles.page} scrollY>
      <View className={styles.placeholder}>
        <Text className={styles.icon}>📊</Text>
        <Text className={styles.title}>管理员看板</Text>
        <Text className={styles.desc}>功能正在开发中...</Text>
      </View>
    </ScrollView>
  );
};

export default AdminDashboardPage;
