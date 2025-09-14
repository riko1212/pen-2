import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import Sidebar from '../components/Sidebar';
import TransactionForm from '../components/TransactionForm';
import TransactionItem from '../components/TransactionItem';
import SortMenu from '../components/SortMenu';

export default function TransactionsScreen() {
  const [categories, setCategories] = useState(['Home', 'Food', 'Kids']);
  const [transactions, setTransactions] = useState([]);
  const [sortOption, setSortOption] = useState('Date');

  const handleAddCategory = (name) => {
    if (!categories.includes(name)) {
      setCategories([...categories, name]);
    }
  };

  const handleSaveTransaction = (tx) => {
    setTransactions([...transactions, { ...tx, id: Date.now().toString() }]);
  };

  const sortedTransactions = [...transactions].sort((a, b) => {
    if (sortOption === 'Date') return b.date.localeCompare(a.date);
    if (sortOption === 'Sum') return Number(b.sum) - Number(a.sum);
    return 0;
  });

  return (
    <View style={styles.container}>
      {/* Sidebar зліва */}
      <View style={styles.sidebar}>
        <Sidebar
          username="Rico"
          categories={categories}
          onAddCategory={handleAddCategory}
        />
      </View>

      {/* Основна частина справа */}
      <View style={styles.main}>
        <TransactionForm onSave={handleSaveTransaction} />

        <View style={styles.listContainer}>
          <Text style={styles.sectionTitle}>Transactions</Text>

          <SortMenu options={['Date', 'Sum']} onSelect={setSortOption} />

          <FlatList
            data={sortedTransactions}
            renderItem={({ item }) => (
              <TransactionItem
                type={item.type}
                sum={item.sum}
                date={item.date}
              />
            )}
            keyExtractor={(item) => item.id}
            ListEmptyComponent={
              <Text style={styles.emptyText}>No transactions yet</Text>
            }
          />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, flexDirection: 'row', backgroundColor: '#F6F6F6' },
  sidebar: { flex: 1 },
  main: { flex: 3, padding: 16 },
  listContainer: { marginTop: 16, flex: 1 },
  sectionTitle: { fontSize: 18, fontWeight: '700', marginBottom: 8 },
  emptyText: { textAlign: 'center', color: '#999', marginTop: 20 },
});
