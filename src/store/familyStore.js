import { create } from "zustand";
import AsyncStorage from "@react-native-async-storage/async-storage";

const STORAGE_KEY = "FAMILY_TREE_DATA";

const useFamilyStore = create((set, get) => ({
  people: {},

  /* ------------------ BASIC ACTIONS ------------------ */

  addPerson: (person) =>
    set((state) => ({
      people: {
        ...state.people,
        [person.id]: {
          ...person,
          relations: person.relations || {
            parents: [],
            children: [],
            spouse: null,
          },
        },
      },
    })),

  updatePerson: (id, updates) =>
    set((state) => ({
      people: {
        ...state.people,
        [id]: {
          ...state.people[id],
          ...updates,
        },
      },
    })),

  updatePersonName: (id, name) =>
    set((state) => ({
      people: {
        ...state.people,
        [id]: {
          ...state.people[id],
          name,
        },
      },
    })),

  deletePerson: (id) =>
    set((state) => {
      const people = { ...state.people };
      const person = people[id];

      if (!person) return state;

      // Remove from parents
      person.relations.parents.forEach((parentId) => {
        people[parentId].relations.children = people[
          parentId
        ].relations.children.filter((cid) => cid !== id);
      });

      // Remove from children
      person.relations.children.forEach((childId) => {
        people[childId].relations.parents = people[
          childId
        ].relations.parents.filter((pid) => pid !== id);
      });

      // Remove spouse link
      if (person.relations.spouse) {
        people[person.relations.spouse].relations.spouse = null;
      }

      delete people[id];
      return { people };
    }),

  /* ------------------ RELATIONSHIP HELPERS ------------------ */

  addParent: (personId, parentId) =>
    set((state) => {
      if (personId === parentId) return state;

      const people = { ...state.people };

      if (!people[personId].relations.parents.includes(parentId)) {
        people[personId].relations.parents.push(parentId);
      }

      if (!people[parentId].relations.children.includes(personId)) {
        people[parentId].relations.children.push(personId);
      }

      return { people };
    }),

  addChild: (personId, childId) =>
    set((state) => {
      if (personId === childId) return state;

      const people = { ...state.people };

      if (!people[personId].relations.children.includes(childId)) {
        people[personId].relations.children.push(childId);
      }

      if (!people[childId].relations.parents.includes(personId)) {
        people[childId].relations.parents.push(personId);
      }

      return { people };
    }),

  addSpouseSafe: (person1Id, person2Id) =>
    set((state) => {
      if (person1Id === person2Id) return state;

      const people = { ...state.people };

      people[person1Id].relations.spouse = person2Id;
      people[person2Id].relations.spouse = person1Id;

      return { people };
    }),

  addParentChild: (parentId, childId) =>
    set((state) => {
      const people = { ...state.people };

      people[parentId].relations.children.push(childId);
      people[childId].relations.parents.push(parentId);

      return { people };
    }),

  addSpouse: (person1Id, person2Id) =>
    set((state) => {
      const people = { ...state.people };

      people[person1Id].relations.spouse = person2Id;
      people[person2Id].relations.spouse = person1Id;

      return { people };
    }),

  /* ------------------ STORAGE ------------------ */

  saveToStorage: async () => {
    const data = JSON.stringify(get().people);
    await AsyncStorage.setItem(STORAGE_KEY, data);
  },

  loadFromStorage: async () => {
    const data = await AsyncStorage.getItem(STORAGE_KEY);
    if (data) {
      set({ people: JSON.parse(data) });
    }
  },

  clearAll: async () => {
    await AsyncStorage.removeItem(STORAGE_KEY);
    set({ people: {} });
  },
}));

export default useFamilyStore;
