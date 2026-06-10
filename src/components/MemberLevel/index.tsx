import React from 'react';
import { View, Text } from '@tarojs/components';
import classnames from 'classnames';
import styles from './index.module.scss';

interface MemberLevelProps {
  level: number;
  levelName: string;
  experience: number;
  nextLevelExp: number;
  color?: string;
}

const MemberLevel: React.FC<MemberLevelProps> = ({
  level,
  levelName,
  experience,
  nextLevelExp,
  color = '#4CAF50'
}) => {
  const progress = Math.min((experience / nextLevelExp) * 100, 100);

  return (
    <View className={styles.card} style={{ background: `linear-gradient(135deg, ${color}CC 0%, ${color}99 100%)` }}>
      <View className={styles.header}>
        <View className={styles.levelBadge}>
          <Text className={styles.levelText}>Lv.{level}</Text>
        </View>
        <View className={styles.levelInfo}>
          <Text className={styles.levelName}>{levelName}</Text>
          <Text className={styles.expText}>经验值 {experience} / {nextLevelExp}</Text>
        </View>
      </View>
      <View className={styles.progressBar}>
        <View className={styles.progressFill} style={{ width: `${progress}%` }} />
      </View>
      <View className={styles.footer}>
        <Text className={styles.tipText">
          再获得 {nextLevelExp - experience} 经验值即可升级
        </Text>
      </View>
    </View>
  );
};

export default MemberLevel;
