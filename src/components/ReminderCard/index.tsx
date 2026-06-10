import React from 'react';
import { View, Text, Button } from '@tarojs/components';
import classnames from 'classnames';
import styles from './index.module.scss';
import { Reminder } from '@/types/plant';

interface ReminderCardProps {
  reminder: Reminder;
  onComplete?: () => void;
  onClick?: () => void;
}

const ReminderCard: React.FC<ReminderCardProps> = ({ reminder, onComplete, onClick }) => {
  const typeMap: Record<string, { icon: string; text: string; color: string }> = {
    water: { icon: '💧', text: '浇水', color: '#2196F3' },
    fertilizer: { icon: '🌿', text: '施肥', color: '#8BC34A' },
    prune: { icon: '✂️', text: '修剪', color: '#FF9800' },
    harvest: { icon: '🍅', text: '收获', color: '#E91E63' }
  };

  const typeInfo = typeMap[reminder.type] || typeMap.water;

  return (
    <View className={classnames(styles.card, reminder.done && styles.done)} onClick={onClick}>
      <View className={styles.iconWrapper} style={{ backgroundColor: typeInfo.color + '20' }}>
        <Text className={styles.icon}>{typeInfo.icon}</Text>
      </View>
      <View className={styles.content}>
        <View className={styles.header}>
          <Text className={styles.type} style={{ color: typeInfo.color }}>{typeInfo.text}</Text>
          <Text className={styles.time}>{reminder.time}</Text>
        </View>
        <Text className={styles.plantName}>{reminder.plantName}</Text>
        <Text className={styles.date}>{reminder.date}</Text>
      </View>
      {!reminder.done && onComplete && (
        <Button
          className={styles.completeBtn}
          onClick={(e) => {
            e.stopPropagation();
            onComplete();
          }}
        >
          <Text>完成</Text>
        </Button>
      )}
    </View>
  );
};

export default ReminderCard;
