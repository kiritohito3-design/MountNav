import { NativeTabs } from 'expo-router/native-tabs';

import { Warna } from '@/theme/tokens';

export default function TabsLayout() {
  return (
    <NativeTabs
      backgroundColor={Warna.surfaceRaised}
      indicatorColor={Warna.primarySoft}
      labelStyle={{ selected: { color: Warna.primary } }}>
      <NativeTabs.Trigger name="index">
        <NativeTabs.Trigger.Label>Dashboard</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf="house.fill" drawable="ic_menu_home" />
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="peta">
        <NativeTabs.Trigger.Label>Peta</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf="map.fill" drawable="ic_menu_mapmode" />
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="pendakian">
        <NativeTabs.Trigger.Label>Pendakian</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf="figure.hiking" drawable="ic_menu_compass" />
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="logbook">
        <NativeTabs.Trigger.Label>Logbook</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf="book.fill" drawable="ic_menu_recent_history" />
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="pengaturan">
        <NativeTabs.Trigger.Label>Pengaturan</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf="gearshape.fill" drawable="ic_menu_manage" />
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}
