import { useAuth } from "@/contexts/AuthContext";
import React, { useState } from "react";
import {
  Alert,
  FlatList,
  Modal,
  StatusBar,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

interface Transaction {
  id: string;
  amount: number;
  category: string;
  description: string;
  date: string;
  type: 'expense' | 'income';
}

export default function SpendPage() {
  const { user } = useAuth();

  const [showAddTransactionModal, setShowAddTransactionModal] = useState(false);
  const [newAmount, setNewAmount] = useState('');
  const [newCategory, setNewCategory] = useState('');
  const [newDescription, setNewDescription] = useState('');
  const [transactionType, setTransactionType] = useState<'expense' | 'income'>('expense');
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'expense' | 'income'>('all');

  // Transaction data using KES from your budget
  const [transactions, setTransactions] = useState<Transaction[]>([
    {
      id: '1',
      amount: 7000,
      category: 'groceries',
      description: 'Shopping & Groceries',
      date: '2025-10-15',
      type: 'expense'
    },
    {
      id: '2',
      amount: 218600,
      category: 'income',
      description: 'Monthly Income',
      date: '2025-10-01',
      type: 'income'
    },
    {
      id: '3',
      amount: 3000,
      category: 'transport',
      description: 'Total Transport',
      date: '2025-10-14',
      type: 'expense'
    },
    {
      id: '4',
      amount: 5900,
      category: 'utilities',
      description: 'Water + Electricity + Gas',
      date: '2025-10-10',
      type: 'expense'
    },
    {
      id: '5',
      amount: 30000,
      category: 'land',
      description: 'Land Payment',
      date: '2025-10-12',
      type: 'expense'
    },
    {
      id: '6',
      amount: 30000,
      category: 'rent',
      description: 'House Rent',
      date: '2025-10-08',
      type: 'expense'
    },
    {
      id: '7',
      amount: 19000,
      category: 'tithe',
      description: 'Church Tithe',
      date: '2025-10-07',
      type: 'expense'
    },
    {
      id: '8',
      amount: 1000,
      category: 'phone',
      description: 'Phone Bill',
      date: '2025-10-05',
      type: 'expense'
    }
  ]);

  const categories = ['tithe', 'rent', 'transport', 'groceries', 'utilities', 'phone', 'training', 'land', 'other'];

  const formatCurrency = (amount: number) => {
    return `KES ${amount.toLocaleString()}`;
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const handleAddTransaction = () => {
    if (!newAmount || !newCategory || !newDescription) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    const amount = parseFloat(newAmount);
    if (isNaN(amount) || amount <= 0) {
      Alert.alert('Error', 'Please enter a valid amount');
      return;
    }

    const newTransaction: Transaction = {
      id: Date.now().toString(),
      amount,
      category: transactionType === 'income' ? 'income' : newCategory,
      description: newDescription,
      date: new Date().toISOString().split('T')[0],
      type: transactionType
    };

    setTransactions([newTransaction, ...transactions]);
    setShowAddTransactionModal(false);
    setNewAmount('');
    setNewCategory('');
    setNewDescription('');

    Alert.alert('Success', `${transactionType === 'income' ? 'Income' : 'Expense'} added successfully!`);
  };

  const filteredTransactions = transactions.filter(transaction => {
    if (selectedFilter === 'all') return true;
    return transaction.type === selectedFilter;
  });

  const totalIncome = transactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpenses = transactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  const getCategoryIcon = (category: string) => {
    const icons: { [key: string]: string } = {
      tithe: '🙏',
      rent: '🏠',
      transport: '🚗',
      groceries: '🛒',
      utilities: '⚡',
      phone: '📱',
      training: '📚',
      land: '🌍',
      other: '💰',
      income: '💰'
    };
    return icons[category] || '💰';
  };

  const renderTransaction = ({ item }: { item: Transaction }) => (
    <View className="bg-white rounded-xl p-4 mb-3 shadow-sm">
      <View className="flex-row items-center justify-between">
        <View className="flex-row items-center flex-1">
          <View className="w-12 h-12 bg-gray-100 rounded-full items-center justify-center mr-4">
            <Text className="text-xl">{getCategoryIcon(item.category)}</Text>
          </View>

          <View className="flex-1">
            <Text className="font-semibold text-gray-800 capitalize">{item.category}</Text>
            <Text className="text-gray-600 text-sm" numberOfLines={1}>{item.description}</Text>
            <Text className="text-gray-400 text-xs">{formatDate(item.date)}</Text>
          </View>
        </View>

        <Text className={`font-bold text-lg ${
          item.type === 'income' ? 'text-green-600' : 'text-red-600'
        }`}>
          {item.type === 'income' ? '+' : '-'}{formatCurrency(item.amount)}
        </Text>
      </View>
    </View>
  );

  return (
    <View className="flex-1 bg-gray-50">
      <StatusBar barStyle="dark-content" backgroundColor="white" />

      {/* Header */}
      <View className="bg-white px-4 pt-12 pb-4 shadow-sm">
        <Text className="text-2xl font-bold text-gray-800">My Spending</Text>
        <Text className="text-gray-600">Track your income and expenses</Text>
      </View>

      <View className="flex-1 px-4 py-6">
        {/* Summary Cards */}
        <View className="flex-row space-x-4 mb-6">
          <View className="flex-1 bg-green-500 rounded-xl p-4">
            <Text className="text-white text-sm opacity-90">Total Income</Text>
            <Text className="text-white text-xl font-bold">{formatCurrency(totalIncome)}</Text>
          </View>

          <View className="flex-1 bg-red-500 rounded-xl p-4">
            <Text className="text-white text-sm opacity-90">Total Expenses</Text>
            <Text className="text-white text-xl font-bold">{formatCurrency(totalExpenses)}</Text>
          </View>
        </View>

        {/* Net Balance */}
        <View className="bg-white rounded-xl p-4 mb-6 shadow-sm">
          <View className="flex-row justify-between items-center">
            <Text className="text-gray-600">Net Balance</Text>
            <Text className={`text-xl font-bold ${
              (totalIncome - totalExpenses) >= 0 ? 'text-green-600' : 'text-red-600'
            }`}>
              {formatCurrency(totalIncome - totalExpenses)}
            </Text>
          </View>
        </View>

        {/* Action Buttons */}
        <View className="flex-row space-x-4 mb-6">
          <TouchableOpacity
            className="flex-1 bg-red-600 rounded-xl p-4"
            onPress={() => {
              setTransactionType('expense');
              setShowAddTransactionModal(true);
            }}
          >
            <Text className="text-white font-semibold text-center">Add Expense</Text>
          </TouchableOpacity>

          <TouchableOpacity
            className="flex-1 bg-green-600 rounded-xl p-4"
            onPress={() => {
              setTransactionType('income');
              setShowAddTransactionModal(true);
            }}
          >
            <Text className="text-white font-semibold text-center">Add Income</Text>
          </TouchableOpacity>
        </View>

        {/* Filter Buttons */}
        <View className="flex-row space-x-2 mb-4">
          <TouchableOpacity
            className={`px-4 py-2 rounded-full border ${
              selectedFilter === 'all' ? 'bg-blue-600 border-blue-600' : 'border-gray-300'
            }`}
            onPress={() => setSelectedFilter('all')}
          >
            <Text className={selectedFilter === 'all' ? 'text-white' : 'text-gray-700'}>
              All
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            className={`px-4 py-2 rounded-full border ${
              selectedFilter === 'expense' ? 'bg-red-600 border-red-600' : 'border-gray-300'
            }`}
            onPress={() => setSelectedFilter('expense')}
          >
            <Text className={selectedFilter === 'expense' ? 'text-white' : 'text-gray-700'}>
              Expenses
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            className={`px-4 py-2 rounded-full border ${
              selectedFilter === 'income' ? 'bg-green-600 border-green-600' : 'border-gray-300'
            }`}
            onPress={() => setSelectedFilter('income')}
          >
            <Text className={selectedFilter === 'income' ? 'text-white' : 'text-gray-700'}>
              Income
            </Text>
          </TouchableOpacity>
        </View>

        {/* Transactions List */}
        <View className="flex-1">
          <Text className="text-lg font-semibold text-gray-800 mb-4">
            Recent Transactions ({filteredTransactions.length})
          </Text>

          <FlatList
            data={filteredTransactions}
            renderItem={renderTransaction}
            keyExtractor={(item) => item.id}
            showsVerticalScrollIndicator={false}
            ListEmptyComponent={
              <View className="bg-white rounded-xl p-8 items-center">
                <Text className="text-gray-500 text-center">No transactions found</Text>
                <Text className="text-gray-400 text-sm text-center mt-2">
                  Add your first {selectedFilter === 'all' ? 'transaction' : selectedFilter} to get started
                </Text>
              </View>
            }
          />
        </View>
      </View>

      {/* Add Transaction Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={showAddTransactionModal}
        onRequestClose={() => setShowAddTransactionModal(false)}
      >
        <View className="flex-1 bg-black/50 justify-end">
          <View className="bg-white rounded-t-3xl p-6">
            <View className="flex-row justify-between items-center mb-6">
              <Text className="text-xl font-semibold text-gray-800">
                Add {transactionType === 'income' ? 'Income' : 'Expense'}
              </Text>
              <TouchableOpacity onPress={() => setShowAddTransactionModal(false)}>
                <Text className="text-gray-500 text-xl">×</Text>
              </TouchableOpacity>
            </View>

            <View className="space-y-4">
              <View>
                <Text className="text-gray-700 font-medium mb-2">Amount</Text>
                <TextInput
                  className="border border-gray-300 rounded-lg px-4 py-3 text-gray-800"
                  placeholder="Enter amount"
                  value={newAmount}
                  onChangeText={setNewAmount}
                  keyboardType="numeric"
                />
              </View>

              {transactionType === 'expense' && (
                <View>
                  <Text className="text-gray-700 font-medium mb-2">Category</Text>
                  <View className="flex-row flex-wrap gap-2">
                    {categories.map((category) => (
                      <TouchableOpacity
                        key={category}
                        className={`px-4 py-2 rounded-full border ${
                          newCategory === category
                            ? 'bg-blue-600 border-blue-600'
                            : 'border-gray-300'
                        }`}
                        onPress={() => setNewCategory(category)}
                      >
                        <Text className={`capitalize ${
                          newCategory === category ? 'text-white' : 'text-gray-700'
                        }`}>
                          {category}
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                </View>
              )}

              <View>
                <Text className="text-gray-700 font-medium mb-2">Description</Text>
                <TextInput
                  className="border border-gray-300 rounded-lg px-4 py-3 text-gray-800"
                  placeholder="What was this for?"
                  value={newDescription}
                  onChangeText={setNewDescription}
                  multiline
                  numberOfLines={3}
                />
              </View>

              <TouchableOpacity
                className={`${transactionType === 'income' ? 'bg-green-600' : 'bg-red-600'} rounded-lg py-4 mt-6`}
                onPress={handleAddTransaction}
              >
                <Text className="text-white text-center font-semibold text-lg">
                  Add {transactionType === 'income' ? 'Income' : 'Expense'}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}