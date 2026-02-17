import { motion } from 'framer-motion';

interface AnalyzerStatusProps {
  status: string;
}

const AnalyzerStatus = ({ status }: AnalyzerStatusProps) => {
  // Determine status type based on the message content
  let statusType: 'info' | 'success' | 'warning' | 'error' = 'info';
  
  if (status.includes('complete') || status.includes('detected')) {
    statusType = 'success';
  } else if (status.includes('Error') || status.includes('error')) {
    statusType = 'error';
  } else if (status.includes('No patterns') || status.includes('try adding')) {
    statusType = 'warning';
  }

  // Set appropriate colors based on status type
  const statusColors = {
    info: 'text-blue-600 bg-blue-50 border-blue-200',
    success: 'text-green-600 bg-green-50 border-green-200',
    warning: 'text-yellow-600 bg-yellow-50 border-yellow-200',
    error: 'text-red-600 bg-red-50 border-red-200',
  };

  return (
    <motion.div 
      className={`p-3 rounded-md border ${statusColors[statusType]} text-sm`}
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="font-medium capitalize">{statusType}:</div>
      <div>{status}</div>
    </motion.div>
  );
};

export default AnalyzerStatus;