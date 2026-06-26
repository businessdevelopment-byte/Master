import React from 'react';
import { Page, Text, View, Document, StyleSheet, Svg, Path, Circle } from '@react-pdf/renderer';

const styles = StyleSheet.create({
  page: { backgroundColor: '#f8fafc', fontFamily: 'Helvetica', paddingBottom: 60 },
  headerContainer: { backgroundColor: '#0a2e65', paddingTop: 30, paddingBottom: 40, paddingHorizontal: 30, position: 'relative', marginBottom: 20 },
  innerHeaderBox: { borderWidth: 1, borderColor: '#4267b2', padding: 15, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#0c387a' },
  headerTitle: { color: '#ffffff', fontSize: 16, fontWeight: 'bold', textTransform: 'uppercase' },
  dateBox: { position: 'absolute', bottom: -15, left: 30, backgroundColor: '#ffffff', paddingVertical: 10, paddingHorizontal: 15, width: '60%', borderWidth: 1, borderColor: '#eeeeee' },
  dateText: { fontSize: 11, fontWeight: 'bold', color: '#0a2e65' },
  body: { paddingHorizontal: 30 },
  moduleNameText: { fontSize: 16, fontWeight: 'bold', color: '#222222', marginTop: 10 },
  sectionTitle: { fontSize: 11, fontWeight: 'bold', color: '#0a2e65', marginBottom: 10, marginTop: 10 },
  cardsContainer: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 15, marginTop: 5 },
  cardItem: { width: '31%', backgroundColor: '#ffffff', padding: 10, borderRadius: 8, borderWidth: 1, borderColor: '#e2e8f0' },
  cardTopRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 6 },
  cardIconBoxCompleted: { width: 20, height: 20, borderRadius: 4, backgroundColor: '#dcfce7', justifyContent: 'center', alignItems: 'center', marginRight: 6 },
  cardIconBoxInProgress: { width: 20, height: 20, borderRadius: 4, backgroundColor: '#fef3c7', justifyContent: 'center', alignItems: 'center', marginRight: 6 },
  cardIconBoxNotStarted: { width: 20, height: 20, borderRadius: 4, backgroundColor: '#fee2e2', justifyContent: 'center', alignItems: 'center', marginRight: 6 },
  cardMiddleRow: { flexDirection: 'row', alignItems: 'baseline' },
  cardCountText: { fontSize: 18, fontWeight: 'bold', color: '#0f172a', marginRight: 4 },
  cardLabelTextCompleted: { fontSize: 8, fontWeight: 'bold', color: '#16a34a' },
  cardLabelTextInProgress: { fontSize: 8, fontWeight: 'bold', color: '#d97706' },
  cardLabelTextNotStarted: { fontSize: 8, fontWeight: 'bold', color: '#dc2626' },
  tableHeaderWrap: { flexDirection: 'row', justifyContent: 'space-between', borderBottomWidth: 1, borderBottomColor: '#0a2e65', paddingBottom: 6, marginBottom: 10 },
  tableHeaderTitle: { fontSize: 10, fontWeight: 'bold', color: '#0a2e65' },
  tableSubTitle: { fontSize: 8, color: '#64748b' },
  table: { width: '100%', backgroundColor: '#ffffff', borderRadius: 8, padding: 8, borderWidth: 1, borderColor: '#e2e8f0' },
  tableRowHeader: { flexDirection: 'row', paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: '#e2e8f0' },
  tableRow: { flexDirection: 'row', paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: '#f1f5f9', alignItems: 'center' },
  col1: { width: '15%', paddingHorizontal: 4 },
  col2: { width: '20%', paddingHorizontal: 4 },
  col3: { width: '30%', paddingHorizontal: 4 },
  col4: { width: '15%', paddingHorizontal: 4 },
  col5: { width: '20%', paddingHorizontal: 4 },
  colTextHeader: { fontSize: 8, fontWeight: 'bold', color: '#475569' },
  colText: { fontSize: 8, color: '#1e293b' },
  colTextSuccess: { fontSize: 8, color: '#16a34a', fontWeight: 'bold' },
  colTextWarning: { fontSize: 8, color: '#d97706', fontWeight: 'bold' },
  emptyText: { fontSize: 10, color: '#64748b', textAlign: 'center', marginTop: 20 },
  badge: { backgroundColor: '#eff6ff', borderWidth: 1, borderColor: '#dbeafe', borderRadius: 50, paddingVertical: 4, paddingHorizontal: 8, marginBottom: 8, alignSelf: 'flex-start' },
  badgeText: { color: '#2563eb', fontSize: 6, fontWeight: 'bold', letterSpacing: 1, textTransform: 'uppercase' },
  moduleSubtitle: { fontSize: 9, color: '#64748b', marginTop: 4, marginBottom: 15 },
  divider: { height: 1, backgroundColor: '#e2e8f0', flex: 1, marginLeft: 10 },
  headerRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 5 },
  footer: { position: 'absolute', bottom: 30, left: 30, right: 30, flexDirection: 'row', justifyContent: 'space-between', borderTopWidth: 1, borderTopColor: '#e2e8f0', paddingTop: 10 },
  footerText: { fontSize: 8, color: '#94a3b8' },
});

const padZero = (num) => String(num || 0).padStart(2, '0');

export const AllModulesPDF = ({ dataSheetRows = [], reportDate, reportType = 'full' }) => {
  const today = reportDate || new Date().toLocaleDateString('en-US', { day: '2-digit', month: 'short', year: 'numeric' });

  // Group rows by module (column index 2 = FMS/module name)
  const moduleMap = {};
  dataSheetRows.forEach(row => {
    const moduleName = row[2] ? String(row[2]).trim() : 'General';
    if (!moduleMap[moduleName]) moduleMap[moduleName] = [];
    moduleMap[moduleName].push({
      fmsName: row[0] || '',
      department: row[0] || '',
      taskName: row[3] || '',
      personName: row[4] || '',
      planned: row[7] || '',
      actual: row[8] || '',
      delay: '',
      progress: row[11] ? String(row[11]) : '0',
      status: row[8] ? 'Completed' : 'Pending',
      date: today,
    });
  });

  const modules = Object.keys(moduleMap).map(name => ({ id: name, name }));

  const totalCompleted = dataSheetRows.filter(row => row[8]).length;
  const totalPending = dataSheetRows.filter(row => !row[8] && row[7]).length;

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.headerContainer} fixed>
          <View style={styles.dateBox}>
            <Text style={styles.dateText}>Executive Overview - {today}</Text>
          </View>
        </View>

        <View style={styles.body}>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>All-Module Summary</Text>
          </View>
          <Text style={styles.moduleNameText}>Project Report Summary</Text>
          <Text style={styles.moduleSubtitle}>Aggregated task status across all operations and departments</Text>

          <Text style={styles.sectionTitle}>Global Portfolio Status</Text>
          <View style={styles.cardsContainer}>
            <View style={styles.cardItem}>
              <View style={styles.cardTopRow}>
                <View style={styles.cardIconBoxCompleted}>
                  <Svg viewBox="0 0 24 24" width={10} height={10}>
                    <Circle cx="12" cy="12" r="9" stroke="#16a34a" strokeWidth={2} fill="none" />
                    <Path d="M 8 12 L 11 15 L 16 10" stroke="#16a34a" strokeWidth={2} fill="none" />
                  </Svg>
                </View>
                <Text style={styles.cardLabelTextCompleted}>COMPLETED</Text>
              </View>
              <View style={styles.cardMiddleRow}>
                <Text style={styles.cardCountText}>{padZero(totalCompleted)}</Text>
              </View>
            </View>

            <View style={styles.cardItem}>
              <View style={styles.cardTopRow}>
                <View style={styles.cardIconBoxInProgress}>
                  <Svg viewBox="0 0 24 24" width={10} height={10}>
                    <Circle cx="12" cy="12" r="9" stroke="#d97706" strokeWidth={2} fill="none" />
                    <Path d="M 12 7 L 12 12 L 15 14" stroke="#d97706" strokeWidth={2} fill="none" />
                  </Svg>
                </View>
                <Text style={styles.cardLabelTextInProgress}>PENDING TODAY</Text>
              </View>
              <View style={styles.cardMiddleRow}>
                <Text style={styles.cardCountText}>{padZero(totalPending)}</Text>
              </View>
            </View>

            <View style={styles.cardItem}>
              <View style={styles.cardTopRow}>
                <View style={styles.cardIconBoxNotStarted}>
                  <Svg viewBox="0 0 24 24" width={10} height={10}>
                    <Circle cx="12" cy="12" r="9" stroke="#dc2626" strokeWidth={2} fill="none" />
                    <Path d="M 12 9 L 12 15 M 9 12 L 15 12" stroke="#dc2626" strokeWidth={2} fill="none" />
                  </Svg>
                </View>
                <Text style={styles.cardLabelTextNotStarted}>TOTAL ROWS</Text>
              </View>
              <View style={styles.cardMiddleRow}>
                <Text style={styles.cardCountText}>{padZero(dataSheetRows.length)}</Text>
              </View>
            </View>
          </View>

          <Text style={styles.sectionTitle}>Breakdown by Module</Text>
          <View style={styles.table}>
            <View style={styles.tableRowHeader}>
              <Text style={[styles.col3, styles.colTextHeader]}>Module Name</Text>
              <Text style={[styles.col4, styles.colTextHeader]}>Total Tasks</Text>
              <Text style={[styles.col4, styles.colTextHeader]}>Completed</Text>
              <Text style={[styles.col4, styles.colTextHeader]}>Pending</Text>
            </View>
            {modules.map((mod) => {
              const rows = moduleMap[mod.id] || [];
              const completed = rows.filter(r => r.actual).length;
              const pending = rows.filter(r => !r.actual).length;
              return (
                <View key={mod.id} style={styles.tableRow} wrap={false}>
                  <Text style={[styles.col3, styles.colText]}>{String(mod.name)}</Text>
                  <Text style={[styles.col4, styles.colText]}>{rows.length}</Text>
                  <Text style={[styles.col4, styles.colTextSuccess]}>{completed}</Text>
                  <Text style={[styles.col4, styles.colTextWarning]}>{pending}</Text>
                </View>
              );
            })}
          </View>
        </View>

        <View style={styles.footer} fixed>
          <Text style={styles.footerText}>Powered by Botivate</Text>
          <Text style={styles.footerText} render={({ pageNumber, totalPages }) => (`Page ${pageNumber} of ${totalPages}`)} />
        </View>
      </Page>

      {reportType === 'full' && modules.map((module) => {
        const rows = moduleMap[module.id] || [];
        const completed = rows.filter(r => r.actual).length;
        const pending = rows.filter(r => !r.actual).length;

        return (
          <Page key={module.id} size="A4" style={styles.page}>
            <View style={styles.headerContainer} fixed>
              <View style={styles.dateBox}>
                <Text style={styles.dateText}>Daily Report - {today}</Text>
              </View>
            </View>

            <View style={styles.body}>
              <View style={styles.headerRow}>
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>Module: {String(module.id)}</Text>
                </View>
                <View style={styles.divider} />
              </View>
              <Text style={styles.moduleNameText}>{String(module.name)}</Text>
              <Text style={styles.moduleSubtitle}>Monitoring live operations and work reports</Text>

              <Text style={styles.sectionTitle}>Tasks Summary</Text>
              <View style={styles.cardsContainer}>
                <View style={styles.cardItem}>
                  <View style={styles.cardTopRow}>
                    <View style={styles.cardIconBoxCompleted}>
                      <Svg viewBox="0 0 24 24" width={10} height={10}>
                        <Circle cx="12" cy="12" r="9" stroke="#16a34a" strokeWidth={2} fill="none" />
                        <Path d="M 8 12 L 11 15 L 16 10" stroke="#16a34a" strokeWidth={2} fill="none" />
                      </Svg>
                    </View>
                    <Text style={styles.cardLabelTextCompleted}>COMPLETED</Text>
                  </View>
                  <View style={styles.cardMiddleRow}>
                    <Text style={styles.cardCountText}>{padZero(completed)}</Text>
                  </View>
                </View>
                <View style={styles.cardItem}>
                  <View style={styles.cardTopRow}>
                    <View style={styles.cardIconBoxInProgress}>
                      <Svg viewBox="0 0 24 24" width={10} height={10}>
                        <Circle cx="12" cy="12" r="9" stroke="#d97706" strokeWidth={2} fill="none" />
                        <Path d="M 12 7 L 12 12 L 15 14" stroke="#d97706" strokeWidth={2} fill="none" />
                      </Svg>
                    </View>
                    <Text style={styles.cardLabelTextInProgress}>PENDING</Text>
                  </View>
                  <View style={styles.cardMiddleRow}>
                    <Text style={styles.cardCountText}>{padZero(pending)}</Text>
                  </View>
                </View>
                <View style={styles.cardItem}>
                  <View style={styles.cardTopRow}>
                    <View style={styles.cardIconBoxNotStarted}>
                      <Svg viewBox="0 0 24 24" width={10} height={10}>
                        <Circle cx="12" cy="12" r="9" stroke="#dc2626" strokeWidth={2} fill="none" />
                        <Path d="M 12 9 L 12 15 M 9 12 L 15 12" stroke="#dc2626" strokeWidth={2} fill="none" />
                      </Svg>
                    </View>
                    <Text style={styles.cardLabelTextNotStarted}>TOTAL</Text>
                  </View>
                  <View style={styles.cardMiddleRow}>
                    <Text style={styles.cardCountText}>{padZero(rows.length)}</Text>
                  </View>
                </View>
              </View>

              <View style={styles.tableHeaderWrap}>
                <Text style={styles.tableHeaderTitle}>Task Updates: {today}</Text>
                <Text style={styles.tableSubTitle}>Category: {String(module.name)}</Text>
              </View>

              <View style={styles.table}>
                <View style={styles.tableRowHeader}>
                  <Text style={[styles.col2, styles.colTextHeader]}>Person</Text>
                  <Text style={[styles.col3, styles.colTextHeader]}>Task</Text>
                  <Text style={[styles.col2, styles.colTextHeader]}>Planned</Text>
                  <Text style={[styles.col2, styles.colTextHeader]}>Actual</Text>
                  <Text style={[styles.col1, styles.colTextHeader]}>Status</Text>
                </View>
                {rows.length > 0 ? rows.map((r, idx) => (
                  <View key={idx} style={styles.tableRow} wrap={false}>
                    <Text style={[styles.col2, styles.colText]}>{String(r.personName || '-')}</Text>
                    <Text style={[styles.col3, styles.colText]}>{String(r.taskName || '-')}</Text>
                    <Text style={[styles.col2, styles.colText]}>{String(r.planned || '-')}</Text>
                    <Text style={[styles.col2, styles.colText]}>{String(r.actual || '-')}</Text>
                    <Text style={[styles.col1, r.actual ? styles.colTextSuccess : styles.colTextWarning]}>
                      {r.actual ? 'Done' : 'Pending'}
                    </Text>
                  </View>
                )) : (
                  <Text style={styles.emptyText}>No tasks found for this module.</Text>
                )}
              </View>
            </View>

            <View style={styles.footer} fixed>
              <Text style={styles.footerText}>Powered by Botivate</Text>
              <Text style={styles.footerText} render={({ pageNumber, totalPages }) => (`Page ${pageNumber} of ${totalPages}`)} />
            </View>
          </Page>
        );
      })}
    </Document>
  );
};

export default AllModulesPDF;
