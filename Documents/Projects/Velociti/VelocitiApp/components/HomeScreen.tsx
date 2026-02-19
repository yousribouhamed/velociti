import React from 'react';
import { Dimensions, Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

const FRAME_WIDTH = 437;
const FRAME_HEIGHT = 950;
const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');
const scaleX = SCREEN_WIDTH / FRAME_WIDTH;
const scaleY = SCREEN_HEIGHT / FRAME_HEIGHT;

const IMG_FRAME_115 = 'https://www.figma.com/api/mcp/asset/e7b0056f-5b58-49ab-9f88-9063e1d4f806';
const IMG_RECTANGLE_792 = 'https://www.figma.com/api/mcp/asset/6431ffe1-5961-469c-aabd-cec077495701';
const IMG_RECTANGLE_793 = 'https://www.figma.com/api/mcp/asset/6d525cc8-b8ea-4a4a-9a2b-bc9931dcad44';
const IMG_RECTANGLE_794 = 'https://www.figma.com/api/mcp/asset/470d6875-49cf-4bfe-ae0d-64784bc4c306';
const IMG_CATEGORY_RUNNING = 'https://www.figma.com/api/mcp/asset/4065b3f6-91d7-4ea5-91c3-3551e099ece5';
const IMG_CATEGORY_PUSHUPS = 'https://www.figma.com/api/mcp/asset/12b45164-ec42-4f48-ba41-2ba5df3b0ba7';
const IMG_CATEGORY_WEIGHTS = 'https://www.figma.com/api/mcp/asset/07129fd6-368b-4c8d-970d-c07ce320fac4';
const IMG_ICON_CHECK = 'https://www.figma.com/api/mcp/asset/e027dab4-63e0-471a-955a-4e0bcd6e7927';
const IMG_ICON_MEDAL = 'https://www.figma.com/api/mcp/asset/609d6b1e-73e1-4a3e-b4de-6893b80cc54b';
const IMG_ICON_CLOCK = 'https://www.figma.com/api/mcp/asset/e72ca6dd-dd13-48d7-80a3-ed92d457ef1b';
const IMG_ICON_USERS = 'https://www.figma.com/api/mcp/asset/f865a9d7-a2f4-4acb-9d46-c33db7be8ba3';
const IMG_ICON_SETTINGS = 'https://www.figma.com/api/mcp/asset/97def959-67ff-444d-ba78-847939b68332';
const IMG_ICON_STEPS = 'https://www.figma.com/api/mcp/asset/cd401778-80ae-408a-881c-1e486ec00678';
const IMG_ICON_FLAME = 'https://www.figma.com/api/mcp/asset/4643db9e-b1f9-4082-919d-d974735bc20c';
const IMG_ICON_CLOCK_SMALL = 'https://www.figma.com/api/mcp/asset/5a9e387d-2174-4757-b0f4-4545e8f29885';
const IMG_ICON_USERS_SMALL = 'https://www.figma.com/api/mcp/asset/0bfb4a0e-6cf2-46d3-b1cf-8a718b26187a';
const IMG_ICON_USERS_SMALL_ALT = 'https://www.figma.com/api/mcp/asset/c5aa6e2f-7dec-4a53-b3ea-ef252e321fa7';
const IMG_BATTERY = 'https://www.figma.com/api/mcp/asset/32a2ab68-50d2-4045-8e00-b522bebcd16e';
const IMG_SIGNAL = 'https://www.figma.com/api/mcp/asset/fbf5a345-cf75-491a-b9b1-73745d643a1c';
const IMG_WIFI = 'https://www.figma.com/api/mcp/asset/831ca2f0-0bd5-4e2b-96c5-204f20043cbd';

type Challenge = {
  id: string;
  titleTop: string;
  titleBottom: string;
  daysLeft: string;
  joined: string;
  percent: string;
};

const CHALLENGES: Challenge[] = [
  {
    id: 'challenge-1',
    titleTop: '10K Steps Daily',
    titleBottom: 'Challenge',
    daysLeft: '5 days left',
    joined: '21',
    percent: '12%',
  },
  {
    id: 'challenge-2',
    titleTop: '10K Steps Daily',
    titleBottom: 'Challenge',
    daysLeft: '5 days left',
    joined: '21',
    percent: '12%',
  },
];

type Featured = {
  id: string;
  title: string;
  startsAt: string;
  joined: string;
  badge: string;
  imageOverlay: string;
  joinLabel?: string;
  usersIcon: string;
};

const FEATURED: Featured[] = [
  {
    id: 'featured-1',
    title: 'Dubai Marathon Prep',
    startsAt: 'Starts 1 Dec',
    joined: '510 Joined',
    badge: 'Free | Voucher',
    imageOverlay: IMG_RECTANGLE_793,
    joinLabel: 'Join',
    usersIcon: IMG_ICON_USERS_SMALL,
  },
  {
    id: 'featured-2',
    title: 'Morning Yoga Challenge',
    startsAt: 'Starts 28 Nov',
    joined: '510 Joined',
    badge: 'Free | Voucher',
    imageOverlay: IMG_RECTANGLE_794,
    usersIcon: IMG_ICON_USERS_SMALL_ALT,
  },
];

type Category = {
  id: string;
  title: string;
  image: string;
};

const CATEGORIES: Category[] = [
  { id: 'category-running', title: 'Running', image: IMG_CATEGORY_RUNNING },
  { id: 'category-pushups', title: 'Push Ups', image: IMG_CATEGORY_PUSHUPS },
  { id: 'category-weights', title: 'Weights', image: IMG_CATEGORY_WEIGHTS },
];

function ChallengeCard({ challenge }: { challenge: Challenge }) {
  return (
    <View style={styles.challengeCard}>
      <View style={styles.challengeHeaderRow}>
        <View style={styles.challengeIconWrap}>
          <Image source={{ uri: IMG_ICON_MEDAL }} style={styles.challengeIcon} resizeMode="contain" />
        </View>

        <View style={styles.challengeTextWrap}>
          <Text style={styles.challengeTitle}>{challenge.titleTop}</Text>
          <Text style={styles.challengeTitle}>{challenge.titleBottom}</Text>

          <View style={styles.challengeMetaRow}>
            <Image source={{ uri: IMG_ICON_CLOCK }} style={styles.metaIcon} resizeMode="contain" />
            <Text style={styles.challengeMetaText}>{challenge.daysLeft}</Text>
            <View style={styles.challengeDivider} />
            <Image source={{ uri: IMG_ICON_USERS }} style={styles.metaIcon} resizeMode="contain" />
            <Text style={styles.challengeMetaText}>{challenge.joined}</Text>
          </View>
        </View>
      </View>

      <Text style={styles.challengePercent}>{challenge.percent}</Text>
    </View>
  );
}

function FeaturedCard({ featured }: { featured: Featured }) {
  return (
    <View style={styles.featuredCard}>
      <View style={styles.featuredImageWrap}>
        <Image source={{ uri: IMG_RECTANGLE_792 }} style={styles.featuredBaseImage} resizeMode="cover" />
        <Image source={{ uri: featured.imageOverlay }} style={styles.featuredOverlayImage} resizeMode="cover" />
      </View>

      <View style={styles.featuredBadgeRow}>
        <View style={styles.featuredBadgePill}>
          <Text style={styles.featuredBadgeText}>{featured.badge}</Text>
        </View>
      </View>

      <View style={styles.featuredBody}>
        <View style={styles.featuredInfoWrap}>
          <Text style={styles.featuredTitle}>{featured.title}</Text>
          <View style={styles.featuredMetaRow}>
            <Image source={{ uri: IMG_ICON_CLOCK_SMALL }} style={styles.featuredMetaIcon} resizeMode="contain" />
            <Text style={styles.featuredMetaText}>{featured.startsAt}</Text>
            <View style={styles.featuredDivider} />
            <Image source={{ uri: featured.usersIcon }} style={styles.featuredMetaIcon} resizeMode="contain" />
            <Text style={styles.featuredMetaText}>{featured.joined}</Text>
          </View>
        </View>

        {featured.joinLabel ? (
          <Pressable style={styles.joinPill}>
            <Text style={styles.joinPillText}>{featured.joinLabel}</Text>
          </Pressable>
        ) : null}
      </View>
    </View>
  );
}

function CategoryCard({ category }: { category: Category }) {
  return (
    <View style={styles.categoryCard}>
      <Image source={{ uri: category.image }} style={styles.categoryImage} resizeMode="cover" />
      <View style={styles.categoryGradientOverlay} />
      <Text style={styles.categoryTitle}>{category.title}</Text>
    </View>
  );
}

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.statusBarWrap}>
        <Text style={styles.statusTime}>9:41</Text>

        <View style={styles.statusIconsRow}>
          <Image source={{ uri: IMG_SIGNAL }} style={styles.statusSignal} resizeMode="contain" />
          <Image source={{ uri: IMG_WIFI }} style={styles.statusWifi} resizeMode="contain" />
          <View style={styles.statusBatteryWrap}>
            <Image source={{ uri: IMG_BATTERY }} style={styles.statusBattery} resizeMode="contain" />
            <View style={styles.statusBatteryFill} />
          </View>
        </View>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.headerRow}>
          <Text style={styles.greetingText}>GOOD MORNING{`\n`}RIDA!</Text>

          <View style={styles.avatarWrap}>
            <Text style={styles.avatarEmoji}>🧑🏽‍💻</Text>
          </View>
        </View>

        <View style={styles.profileCard}>
          <View style={styles.profileRow}>
            <View style={styles.profileIconWrap}>
              <Image source={{ uri: IMG_ICON_CHECK }} style={styles.profileIcon} resizeMode="contain" />
            </View>

            <View style={styles.profileTextWrap}>
              <Text style={styles.profileTitle}>Complete Your Profile Setup</Text>
              <Text style={styles.profileSubtitle}>Set Up Your Journey</Text>
            </View>
          </View>

          <Text style={styles.profilePercentText}>25%</Text>

          <View style={styles.progressTrack}>
            <View style={styles.progressFill} />
          </View>
        </View>

        <View style={styles.sectionWrap}>
          <View style={styles.sectionHeaderRow}>
            <Text style={styles.sectionTitle}>My challenges</Text>
            <Text style={styles.seeAllText}>See all</Text>
          </View>

          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.horizontalList}>
            {CHALLENGES.map((challenge) => (
              <ChallengeCard key={challenge.id} challenge={challenge} />
            ))}
          </ScrollView>
        </View>

        <View style={styles.sectionWrap}>
          <View style={styles.sectionHeaderRow}>
            <Text style={styles.sectionTitle}>Daily activity</Text>
            <Image source={{ uri: IMG_ICON_SETTINGS }} style={styles.settingsIcon} resizeMode="contain" />
          </View>

          <View style={styles.dailyRow}>
            <View style={styles.stepsCard}>
              <Image source={{ uri: IMG_FRAME_115 }} style={styles.stepsCardImage} resizeMode="cover" />
              <View style={styles.stepsCardOverlay} />

              <View style={styles.stepsCardContent}>
                <View>
                  <Text style={styles.stepsValue}>6398</Text>
                  <Text style={styles.stepsLabel}>Steps Taken</Text>
                </View>
                <Image source={{ uri: IMG_ICON_STEPS }} style={styles.stepsIcon} resizeMode="contain" />
              </View>
            </View>

            <View style={styles.caloriesCard}>
              <View>
                <Text style={styles.caloriesValue}>560</Text>
                <Text style={styles.caloriesLabel}>Calories Burned</Text>
              </View>

              <Image source={{ uri: IMG_ICON_FLAME }} style={styles.flameIcon} resizeMode="contain" />
            </View>
          </View>
        </View>

        <View style={styles.sectionWrap}>
          <View style={styles.sectionHeaderRow}>
            <Text style={styles.sectionTitle}>Featured Challenges</Text>
            <Text style={styles.seeAllText}>See all</Text>
          </View>

          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.horizontalList}>
            {FEATURED.map((item) => (
              <FeaturedCard key={item.id} featured={item} />
            ))}
          </ScrollView>
        </View>

        <View style={styles.sectionWrap}>
          <View style={styles.sectionHeaderRow}>
            <Text style={styles.sectionTitle}>Pick a category</Text>
            <Text style={styles.seeAllText}>See all</Text>
          </View>

          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.horizontalList}>
            {CATEGORIES.map((item) => (
              <CategoryCard key={item.id} category={item} />
            ))}
          </ScrollView>
        </View>
      </ScrollView>

      <View style={styles.homeIndicatorWrap}>
        <View style={styles.homeIndicator} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ECEFF2',
    borderRadius: 40 * scaleX,
    overflow: 'hidden',
  },
  statusBarWrap: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    height: 50 * scaleY,
    paddingHorizontal: 22 * scaleX,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    zIndex: 2,
  },
  statusTime: {
    color: '#000000',
    fontSize: 17.05,
    lineHeight: 20.455,
    fontWeight: '700',
    fontFamily: 'System',
  },
  statusIconsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    columnGap: 8 * scaleX,
  },
  statusSignal: {
    width: 19.431 * scaleX,
    height: 12.159 * scaleY,
  },
  statusWifi: {
    width: 17.5 * scaleX,
    height: 12.565 * scaleY,
  },
  statusBatteryWrap: {
    width: 27.841 * scaleX,
    height: 13.068 * scaleY,
    justifyContent: 'center',
  },
  statusBattery: {
    width: '100%',
    height: '100%',
  },
  statusBatteryFill: {
    position: 'absolute',
    right: 5.11 * scaleX,
    width: 20.455 * scaleX,
    height: 8.712 * scaleY,
    borderRadius: 1.6,
    backgroundColor: '#000000',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingTop: 50 * scaleY,
    paddingBottom: 64 * scaleY,
    paddingHorizontal: 20 * scaleX,
    rowGap: 24 * scaleY,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  greetingText: {
    color: '#2A2A2A',
    fontFamily: 'Oswald-Bold',
    fontSize: 32,
    lineHeight: 27,
  },
  avatarWrap: {
    width: 48 * scaleX,
    height: 48 * scaleY,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#CEA6F8',
  },
  avatarEmoji: {
    fontSize: 25 * scaleX,
  },
  profileCard: {
    width: 374 * scaleX,
    borderRadius: 12,
    padding: 12 * scaleX,
    backgroundColor: '#5E02DA',
    justifyContent: 'center',
    rowGap: 12 * scaleY,
  },
  profileRow: {
    flexDirection: 'row',
    alignItems: 'center',
    columnGap: 8 * scaleX,
  },
  profileIconWrap: {
    width: 35 * scaleX,
    height: 35 * scaleY,
    borderRadius: 9999,
    backgroundColor: '#89DE3D',
    padding: 8 * scaleX,
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileIcon: {
    width: 19 * scaleX,
    height: 19 * scaleY,
  },
  profileTextWrap: {
    width: 211 * scaleX,
    rowGap: 4 * scaleY,
  },
  profileTitle: {
    color: '#FFFFFF',
    fontFamily: 'Satoshi-Black',
    fontSize: 16,
    lineHeight: 17.6,
  },
  profileSubtitle: {
    color: '#D5DDE2',
    fontFamily: 'System',
    fontSize: 12,
    lineHeight: 13.2,
  },
  profilePercentText: {
    position: 'absolute',
    right: 12 * scaleX,
    top: 6 * scaleY,
    color: '#D2B8FF',
    fontFamily: 'Satoshi-Black',
    fontStyle: 'italic',
    fontSize: 41.675,
    lineHeight: 45.84,
  },
  progressTrack: {
    width: '100%',
    height: 8 * scaleY,
    borderRadius: 9999,
    backgroundColor: '#FFFFFF',
    overflow: 'hidden',
  },
  progressFill: {
    width: 87.5 * scaleX,
    height: '100%',
    borderRadius: 9999,
    backgroundColor: '#BDF288',
    shadowColor: '#000000',
    shadowOffset: { width: 1, height: 0 },
    shadowOpacity: 0.3,
    shadowRadius: 2,
    elevation: 2,
  },
  sectionWrap: {
    rowGap: 12 * scaleY,
  },
  sectionHeaderRow: {
    width: 374 * scaleX,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  sectionTitle: {
    color: '#000000',
    fontFamily: 'Satoshi-Black',
    fontSize: 20,
    lineHeight: 22,
  },
  seeAllText: {
    color: '#668091',
    fontFamily: 'System',
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '500',
  },
  horizontalList: {
    columnGap: 12 * scaleX,
    paddingRight: 24 * scaleX,
  },
  challengeCard: {
    width: 331 * scaleX,
    borderRadius: 12,
    padding: 12 * scaleX,
    backgroundColor: '#DACEFF',
  },
  challengeHeaderRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    columnGap: 8 * scaleX,
  },
  challengeIconWrap: {
    width: 35 * scaleX,
    height: 35 * scaleY,
    borderRadius: 12,
    backgroundColor: '#89DE3D',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 8 * scaleX,
  },
  challengeIcon: {
    width: 19 * scaleX,
    height: 19 * scaleY,
  },
  challengeTextWrap: {
    rowGap: 4 * scaleY,
  },
  challengeTitle: {
    color: '#22292F',
    fontFamily: 'Satoshi-Black',
    fontSize: 16,
    lineHeight: 17.6,
  },
  challengeMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    columnGap: 8 * scaleX,
  },
  metaIcon: {
    width: 16 * scaleX,
    height: 16 * scaleY,
  },
  challengeMetaText: {
    color: '#4D04AE',
    fontFamily: 'System',
    fontSize: 14,
    lineHeight: 14,
    fontWeight: '500',
  },
  challengeDivider: {
    width: 1,
    height: 12 * scaleY,
    backgroundColor: '#B8A6E9',
  },
  challengePercent: {
    position: 'absolute',
    right: 12 * scaleX,
    top: 19 * scaleY,
    color: '#7D30F4',
    fontFamily: 'Satoshi-Black',
    fontStyle: 'italic',
    fontSize: 41.675,
    lineHeight: 45.84,
  },
  settingsIcon: {
    width: 16 * scaleX,
    height: 16 * scaleY,
  },
  dailyRow: {
    width: 374 * scaleX,
    flexDirection: 'row',
    columnGap: 9 * scaleX,
  },
  stepsCard: {
    width: 182.5 * scaleX,
    height: 99 * scaleY,
    borderRadius: 12,
    overflow: 'hidden',
    justifyContent: 'flex-end',
    padding: 12 * scaleX,
  },
  stepsCardImage: {
    ...StyleSheet.absoluteFillObject,
  },
  stepsCardOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(39,8,85,0.18)',
  },
  stepsCardContent: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
  },
  stepsValue: {
    color: '#FFFFFF',
    fontFamily: 'Satoshi-Black',
    fontSize: 36,
    lineHeight: 39.6,
  },
  stepsLabel: {
    color: '#FFFFFF',
    fontFamily: 'System',
    fontSize: 12,
    lineHeight: 13.2,
    fontWeight: '500',
  },
  stepsIcon: {
    width: 20 * scaleX,
    height: 23 * scaleY,
    marginBottom: 4 * scaleY,
  },
  caloriesCard: {
    flex: 1,
    height: 99 * scaleY,
    borderRadius: 12,
    padding: 12 * scaleX,
    backgroundColor: '#89DE3D',
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
  },
  caloriesValue: {
    color: '#2A2A2A',
    fontFamily: 'Satoshi-Black',
    fontSize: 36,
    lineHeight: 39.6,
  },
  caloriesLabel: {
    color: '#2A2A2A',
    fontFamily: 'System',
    fontSize: 14,
    lineHeight: 15.4,
    fontWeight: '500',
  },
  flameIcon: {
    width: 19.333 * scaleX,
    height: 23.727 * scaleY,
    marginBottom: 4 * scaleY,
  },
  featuredCard: {
    width: 273 * scaleX,
    borderRadius: 12,
    backgroundColor: '#ECEFF2',
    borderWidth: 1,
    borderColor: '#D5DDE2',
    overflow: 'hidden',
    paddingBottom: 12 * scaleY,
    rowGap: 8 * scaleY,
  },
  featuredImageWrap: {
    height: 108 * scaleY,
    width: '100%',
    overflow: 'hidden',
  },
  featuredBaseImage: {
    ...StyleSheet.absoluteFillObject,
  },
  featuredOverlayImage: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: -12 * scaleY,
    height: 274 * scaleY,
  },
  featuredBadgeRow: {
    paddingHorizontal: 8 * scaleX,
    marginTop: -10 * scaleY,
  },
  featuredBadgePill: {
    alignSelf: 'flex-start',
    borderRadius: 6,
    paddingHorizontal: 8 * scaleX,
    height: 20 * scaleY,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#5E02DA',
  },
  featuredBadgeText: {
    color: '#FFFFFF',
    fontFamily: 'System',
    fontSize: 10,
    lineHeight: 11,
    fontWeight: '700',
  },
  featuredBody: {
    paddingHorizontal: 8 * scaleX,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  featuredInfoWrap: {
    flex: 1,
    rowGap: 4 * scaleY,
    paddingRight: 6 * scaleX,
  },
  featuredTitle: {
    color: '#000000',
    fontFamily: 'Satoshi-Black',
    fontSize: 12,
    lineHeight: 13.2,
  },
  featuredMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    columnGap: 4 * scaleX,
  },
  featuredMetaIcon: {
    width: 12 * scaleX,
    height: 12 * scaleY,
  },
  featuredMetaText: {
    color: '#516778',
    fontFamily: 'System',
    fontSize: 10,
    lineHeight: 11,
    fontWeight: '500',
  },
  featuredDivider: {
    width: 1,
    height: 10 * scaleY,
    backgroundColor: '#BCC7D0',
    marginHorizontal: 2 * scaleX,
  },
  joinPill: {
    borderRadius: 6,
    width: 37 * scaleX,
    height: 20 * scaleY,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#5E02DA',
  },
  joinPillText: {
    color: '#FFFFFF',
    fontFamily: 'System',
    fontSize: 12,
    lineHeight: 13.2,
    fontWeight: '700',
  },
  categoryCard: {
    width: 155 * scaleX,
    height: 155 * scaleY,
    borderRadius: 16,
    overflow: 'hidden',
    justifyContent: 'flex-end',
    paddingHorizontal: 20 * scaleX,
    paddingBottom: 19 * scaleY,
  },
  categoryImage: {
    ...StyleSheet.absoluteFillObject,
  },
  categoryGradientOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(42,42,42,0.36)',
  },
  categoryTitle: {
    color: '#FAFAFA',
    fontFamily: 'System',
    fontSize: 18,
    lineHeight: 18,
    fontWeight: '500',
  },
  homeIndicatorWrap: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: 36.9565 * scaleY,
    alignItems: 'center',
    justifyContent: 'center',
  },
  homeIndicator: {
    width: 135 * scaleX,
    height: 5 * scaleY,
    borderRadius: 100,
    backgroundColor: '#000000',
  },
});
