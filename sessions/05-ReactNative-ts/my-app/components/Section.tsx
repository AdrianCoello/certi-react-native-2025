import React, { useState } from "react";
import { 
  StyleSheet,
  Text,
  View
} from "react-native";



type SectionSkillsProps = {
  title: string;
  description: string;
  children?: React.ReactNode;
}

export const SectionSkills =  ({ 
  title = "My section",
  description = "my description"
  , children
 }: SectionSkillsProps) => (
      <View style={styles.section}>
        <Text style={styles.heroTitle}>{title}</Text>
        <Text style={styles.heroSubtitle}>{description}</Text>
        {children}
  </View>
  );

const styles = StyleSheet.create({
    heroTitle: {
    fontSize: 28,
    fontWeight: "700",
    color: "#0f172a",
    marginTop: 4,
  },
  heroSubtitle: { 
    marginTop: 10, 
    color: "#475569", 
    lineHeight: 20 
  },
    section:{
    marginBottom: 20,
  },
  skillGroup: {
    marginTop: 10,
    flexDirection: 'row',
    flexWrap: 'wrap',
  },

  skill: {
    paddingHorizontal: 10,
    backgroundColor: '#e0e7ff',
    borderRadius: 20,
    paddingVertical: 5,
    marginHorizontal: 3,
  },

});
