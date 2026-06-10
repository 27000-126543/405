import React from 'react';
import { View, Text, Image } from '@tarojs/components';
import classnames from 'classnames';
import styles from './index.module.scss';
import { UserPlant, Plant } from '@/types/plant';

interface PlantCardProps {
  plant: UserPlant | Plant;
  onClick?: () => void;
  showStatus?: boolean;
}

const PlantCard: React.FC<PlantCardProps> = ({ plant, onClick, showStatus = true }) => {
  const isUserPlant = 'nickname' in plant;
  const displayName = isUserPlant ? plant.nickname : plant.name;
  const plantName = isUserPlant ? plant.plant.name : plant.name;
  const image = isUserPlant ? plant.plant.image : plant.image;
  const status = isUserPlant ? plant.status : null;
  const difficulty = isUserPlant ? plant.plant.difficulty : plant.difficulty;
  const category = isUserPlant ? plant.plant.category : plant.category;

  const categoryMap: Record<string, string> = {
    vegetable: '蔬菜',
    fruit: '水果',
    flower: '花卉',
    herb: '香草'
  };

  const statusMap: Record<string, { text: string; color: string }> = {
    growing: { text: '生长中', color: '#4CAF50' },
    harvested: { text: '已收获', color: '#FF9800' },
    died: { text: '已枯萎', color: '#F44336' }
  };

  const difficultyMap: Record<string, string> = {
    easy: '简单',
    medium: '中等',
    hard: '困难'
  };

  return (
    <View className={classnames(styles.card)} onClick={onClick}>
      <Image className={styles.image} src={image} mode="aspectFill" />
      <View className={styles.content}>
        <View className={styles.header}>
          <Text className={styles.name}>{displayName}</Text>
          {showStatus && status && (
            <View className={styles.statusBadge} style={{ backgroundColor: statusMap[status]?.color + '20', color: statusMap[status]?.color }}>
              <Text>{statusMap[status]?.text}</Text>
            </View>
          )}
        </View>
        <Text className={styles.subName}>{plantName}</Text>
        <View className={styles.tags}>
          <View className={classnames(styles.tag, styles.tagCategory)}>
            <Text>{categoryMap[category]}</Text>
          </View>
          <View className={classnames(styles.tag, styles.tagDifficulty)}>
            <Text>{difficultyMap[difficulty]}</Text>
          </View>
        </View>
      </View>
    </View>
  );
};

export default PlantCard;
