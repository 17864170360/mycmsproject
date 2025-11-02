<template>
  <div class="app-container">
    <!--*****************************************文件级***********************************-->
    <el-divider content-position="left">文件级</el-divider>
    <el-row :gutter="10" class="mb8">
      <el-col :span="1.5">
        <el-button type="primary" plain icon="el-icon-plus" size="mini" @click="handleAddFile">新增</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="success"
          plain
          icon="el-icon-edit"
          size="mini"
          :disabled="single"
          @click="handleUpdateFile"
          v-if="isAdmin"
        >修改</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="danger"
          plain
          icon="el-icon-edit"
          size="mini"
          :disabled="multiple"
          @click="handleDeleteFile"
          v-if="isAdmin"
        >删除</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button type="info" plain icon="el-icon-upload2" size="mini" @click="handleImportFile">导入</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button type="warning" plain icon="el-icon-edit" size="mini" @click="handleExportFile">导出</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="success"
          plain
          icon="el-icon-edit"
          size="mini"
          :disabled="multiple"
          @click="handleApply"
          v-hasPermi="['system:archives:apply']"
        >归档申请</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="success"
          plain
          icon="el-icon-edit"
          size="mini"
          :disabled="multiple"
          @click="handleApprove"
          v-hasPermi="['system:archives:approve']"
        >归档通过</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="danger"
          plain
          icon="el-icon-edit"
          size="mini"
          :disabled="multiple"
          @click="handleReject"
          v-hasPermi="['system:archives:reject']"
        >归档拒绝</el-button>
      </el-col>
      <!-- <el-col :span="1.5">
        <el-button
          type="warning"
          plain
          icon="el-icon-download"
          size="mini"
          @click="handlePrintMenu"
          v-hasPermi="['system:RecZmPaperManagementD:list']"
        >打印</el-button>
      </el-col>-->
      <el-col :span="1.5">
        <el-button
          type="primary"
          plain
          icon="el-icon-search"
          size="mini"
          @click="handleHeighFile"
        >高级查询</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="success"
          plain
          icon="el-icon-circle-check"
          size="mini"
          @click="handleMultipleFile"
          v-hasPermi="['system:archives:upload']"
        >批量上传</el-button>
      </el-col>
    </el-row>
    <!------------------ 数据表格部分 ---------------->
    <el-table
      :data="fileList"
      @selection-change="handleSelectionChangeFile"
      border
      style="width: 100%"
    >
      <el-table-column type="selection" width="55" align="center" />
      <!-- 可替换部分开始 -->
      <template v-for="(item, index) in tableHeaderView">
        <el-table-column
          v-if="item.propType == 'datetime'"
          :formatter="dateFormat"
          :label="item.label"
          :prop="item.prop"
          align="center"
          :key="index"
          show-overflow-tooltip
        />
        <el-table-column
          v-else
          :label="item.label"
          :prop="item.prop"
          align="center"
          :key="index"
          show-overflow-tooltip
        />
      </template>
      <!-- 可替换部分结束 -->
      <el-table-column
        label="文件"
        align="center"
        prop="filePath"
        min-width="300px"
        show-overflow-tooltip
      >
        <template slot-scope="scope">
          <el-tag type="info" v-if="scope.row.filePath == null || scope.row.filePath === ''">无文件</el-tag>
          <div v-if="scope.row.filePath != null && scope.row.filePath !== ''">
            <li
              :key="path"
              class="el-upload-list__item ele-upload-list__item-content"
              v-for="path in getFilePath(scope.row.filePath)"
            >
              <el-link :href="path" :underline="false" target="_blank">
                <span class="el-icon-document">
                  {{
                  getFileName(path)
                  }}
                </span>
              </el-link>
            </li>
          </div>
        </template>
      </el-table-column>
      <el-table-column label="图片" align="center" prop="imagePath" width="100">
        <template slot-scope="scope">
          <el-tag type="info" v-if="scope.row.imagePath == null || scope.row.imagePath === ''">无图片</el-tag>
          <image-preview
            v-if="scope.row.imagePath != null && scope.row.imagePath !== ''"
            :src="scope.row.imagePath"
            :width="50"
            :height="50"
          />
          <el-tag
            v-if="scope.row.imagePath != null && scope.row.imagePath !== ''"
            type="success"
            class="point"
            @click="printImage(scope.row.imagePath)"
          >打印</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="创建时间" align="center" prop="createTime" show-overflow-tooltip>
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.createTime, '{y}-{m}-{d} {h}:{m}:{s}') }}</span>
        </template>
      </el-table-column>
      <el-table-column label="更新时间" align="center" prop="updateTime" show-overflow-tooltip>
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.updateTime, '{y}-{m}-{d} {h}:{m}:{s}') }}</span>
        </template>
      </el-table-column>
      <el-table-column label="实体借阅状态" align="center" prop="borwStatus">
        <template slot-scope="scope">
          <el-tag v-if="scope.row.borwStatus === '0'">未借出</el-tag>
          <el-tag type="danger" v-if="scope.row.borwStatus === '1'">已借出</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="归档状态" align="center" prop="archStatus" fixed="right">
        <template slot-scope="scope">
          <el-tag type="info" v-if="scope.row.archStatus == 0">未申请</el-tag>
          <el-tag v-if="scope.row.archStatus == 1">申请中</el-tag>
          <el-tag type="success" v-if="scope.row.archStatus == 2">已归档</el-tag>
          <el-tag type="danger" v-if="scope.row.archStatus == 3">审核拒绝</el-tag>
        </template>
      </el-table-column>
      <el-table-column
        label="操作"
        align="center"
        class-name="small-padding fixed-width"
        width="120px"
        fixed="right"
      >
        <template slot-scope="scope">
          <el-button
            size="mini"
            type="text"
            icon="el-icon-edit"
            @click="handleUpdateFile(scope.row)"
            v-if="scope.row.archStatus !== '2'"
          >修改</el-button>
          <el-dropdown size="mini" @command="(command) => handleCommandFile(command, scope.row)">
            <span class="el-dropdown-link">
              <i class="el-icon-d-arrow-right el-icon--right"></i>更多
            </span>
            <el-dropdown-menu slot="dropdown">
              <el-dropdown-item command="anjuanbaoExport" icon="el-icon-circle-check">卷内包导出</el-dropdown-item>
              <el-dropdown-item
                command="handleDeleteFile"
                icon="el-icon-delete"
                v-if="scope.row.archStatus !== '2'"
              >删除</el-dropdown-item>
            </el-dropdown-menu>
          </el-dropdown>
        </template>
      </el-table-column>
    </el-table>

    <el-pagination
      background
      v-show="totalFile > 0"
      @size-change="handleSizeChange"
      @current-change="handleCurrentChange"
      :current-page.sync="pageNum"
      :page-sizes="page_size"
      :page-size.sync="pageSize"
      layout="->, total, sizes, prev, pager, next, jumper"
      :total="totalFile"
    ></el-pagination>

    <!-- 添加或修改文件管理对话框，可替换 -->
    <el-dialog :title="titleFile" :visible.sync="openFile" width="80%" append-to-body>
      <el-form ref="form" :model="form" :rules="rulesFile" label-width="80px">
        <el-row>
          <el-col :span="6">
            <el-form-item label="全宗号" prop="fullAnces">
              <el-input v-model="form.fullAnces" placeholder="请输入全宗号" />
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="顺序号" prop="sequeNum">
              <el-input v-model="form.sequeNum" placeholder="请输入顺序号" />
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="年度" prop="year">
              <el-input v-model="form.year" placeholder="请输入年度" />
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="文件题名" prop="fileTitle">
              <el-input v-model.trim="form.fileTitle" placeholder="请输入文件题名" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="6">
            <el-form-item label="分类号" prop="categoryNo">
              <el-input v-model="form.categoryNo" placeholder="请输入分类号" />
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="密级" prop="secretLevel">
              <el-select v-model="form.secretLevel" filterable clearable placeholder="请选择">
                <el-option
                  v-for="item in dict.type.secret_level"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                ></el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="保存期限" prop="storeTime">
              <el-select v-model="form.storeTime" placeholder="请选择">
                <el-option
                  v-for="item in dict.type.store_time"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                ></el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="6" v-if="is_docNum == 1">
            <el-form-item label="档号" prop="docNum">
              <el-input v-model="form.docNum" placeholder="请输入档号" />
            </el-form-item>
          </el-col>
        </el-row>
        <!-- 可替换部分开始 -->
        <el-row v-if="i%4==0" v-for="(item, i) in tableHeader" :key="i">
          <el-col :span="6" v-for="(item, i) in propGroup(tableHeader,i)" :key="i">
            <el-form-item :label="item.label" :prop="item.prop">
              <el-date-picker
                v-if="item.propType == 'date'"
                v-model="form[item.prop]"
                :placeholder="`请输入` + item.label"
                type="date"
                value-format="yyyy-MM-dd"
                style="width:165px"
                placeholder="选择日期"
              ></el-date-picker>
              <el-date-picker
                v-else-if="item.propType == 'datetime'"
                v-model="form[item.prop]"
                :placeholder="`请输入` + item.label"
                type="datetime"
                value-format="yyyy-MM-dd HH:mm:ss"
                style="width:165px"
                placeholder="选择时间"
              ></el-date-picker>
              <el-input
                v-else-if="item.propType == 'longtext'"
                v-model="form[item.prop]"
                :placeholder="`请输入` + item.label"
                type="textarea"
              />
              <el-input v-else v-model="form[item.prop]" :placeholder="`请输入` + item.label" />
            </el-form-item>
          </el-col>
        </el-row>
        <!-- 可替换部分结束 -->
        <el-form-item label="挂载序号" prop="mountNum">
          <el-input v-model="form.mountNum" placeholder="请输入挂载序号" />
        </el-form-item>
        <el-form-item label="图片上传" prop="imagePath">
          <file-upload v-model="form.imagePath" :fileType="imgType" :data="form.docNum" />
        </el-form-item>
        <el-form-item label="文件上传" prop="filePath">
          <file-upload v-model="form.filePath" :data="form.docNum" />
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button type="primary" @click="submitFormFile">确 定</el-button>
        <el-button @click="cancelFile">取 消</el-button>
      </div>
    </el-dialog>
    <!-- 文件导入对话框 -->
    <el-dialog
      :title="uploadFile.title"
      :visible.sync="uploadFile.open"
      width="400px"
      append-to-body
    >
      <el-upload
        ref="uploadFile"
        :limit="1"
        accept=".xlsx, .xls"
        :headers="uploadFile.headers"
        :action="uploadFile.url"
        :disabled="uploadFile.isUploading"
        :on-progress="handleFileUploadProgressFile"
        :on-success="handleFileSuccessFile"
        :auto-upload="false"
        :data="uploadFile.data"
        drag
      >
        <i class="el-icon-upload"></i>
        <div class="el-upload__text">
          将文件拖到此处，或
          <em>点击上传</em>
        </div>
        <div class="el-upload__tip text-center" slot="tip">
          <span>仅允许导入xls、xlsx格式文件。</span>
          <el-link
            type="primary"
            :underline="false"
            style="font-size: 12px; vertical-align: baseline"
            @click="importTemplateFile"
          >下载模板</el-link>
        </div>
      </el-upload>
      <div slot="footer" class="dialog-footer">
        <el-button type="primary" @click="submitFileFormFile">确 定</el-button>
        <el-button @click="uploadFile.open = false">取 消</el-button>
      </div>
    </el-dialog>
    <!-- 批量文件上传 -->
    <el-dialog :title="titleFile" :visible.sync="openMult" width="80%" append-to-body>
      <el-form label-width="80px">
        <el-form-item label="文件上传">
          <file-upload v-model="filePath" :data="fileNumMult" />
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button type="primary" @click="submitFormFileMult">确 定</el-button>
        <el-button @click="cancelFile">取 消</el-button>
      </div>
    </el-dialog>
    <!-- 文件高级查询对话框 -->
    <el-dialog
      :title="heightFile.title"
      :visible.sync="heightFile.open"
      width="560px"
      append-to-body
    >
      <el-row type="flex" justify="space-between">
        <el-col :span="10">
          <el-select v-model="heightParam" filterable clearable placeholder="请选择字段">
            <el-option
              v-for="item in tableHeaderView"
              :key="item.value"
              :label="item.label"
              :value="item.prop"
            ></el-option>
          </el-select>
        </el-col>
        <el-col :span="2">
          <div style="padding-left: 5px; padding-top: 7px">包含</div>
        </el-col>
        <el-col :span="10">
          <el-input v-model="heightValue" placeholder="请输入查询内容" />
        </el-col>
      </el-row>
      <el-row style="margin-top: 25px">
        <el-col :span="24">
          <el-form
            :model="queryParamsFile"
            ref="queryFormFile"
            :inline="true"
            v-show="showSearch"
            label-width="68px"
          >
            <el-form-item label="归档状态">
              <el-select
                v-model="queryParamsFile.archStatus"
                filterable
                clearable
                placeholder="请选择归档状态"
              >
                <el-option
                  v-for="item in heightOptionFinish"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                ></el-option>
              </el-select>
            </el-form-item>
          </el-form>
        </el-col>
      </el-row>
      <div slot="footer" class="dialog-footer">
        <el-button type="primary" @click="getHeightFile">搜 索</el-button>
        <el-button @click="heightFile.open = false">取 消</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { treeselect, getType } from "@/api/system/type";
import Treeselect from "@riophae/vue-treeselect";
import "@riophae/vue-treeselect/dist/vue-treeselect.css";
import { getToken } from "@/utils/auth";
import print from "print-js";
import { listProp } from "@/api/tool/prop";

import {
  listFileA,
  getFileA,
  addFileA,
  updateFileA,
  delFileA,
  updateApply,
  updateApprove,
  updateReject,
  multFile
} from "@/api/system/archFileA";

export default {
  // 字典
  dicts: ["secret_level", "store_time"],
  // 组件传参
  props: {
    // 表对象集合
    subData: {
      type: Object,
      default: null
    }
  },
  components: { Treeselect },
  data() {
    // 文件id验证
    // var validId = (rule, value, callback) => {
    //     let reg = /^[1-9][0-9]*$/;
    //     if(!reg.test(value)){
    //       callback(new Error('只允许输入0~9阿拉伯数字'));
    //     } else {
    //       callback();
    //     }
    // };
    return {
      imgType: ["png", "jpg", "jpeg"],
      uploadImgUrl: process.env.VUE_APP_BASE_API + "/common/upload", // 上传的图片服务器地址
      // 项目根路径
      baseUrl: process.env.VUE_APP_BASE_API,
      // 非单个禁用
      single: true,
      // 非多个禁用
      multiple: true,
      // 显示搜索条件
      showSearch: true,
      // 分页器每页显示
      page_size: [5, 10, 15, 20, 25, 30, 100],
      // 当前页数
      pageNum: 1,
      // 偏移量
      pageSize: 5,
      // 高级查询值
      heightValue: null,
      // 高级查询参数
      heightParam: null,
      // 判断是否超级管理员
      isAdmin: false,
      // 判断是否开启档号自动生成，0：档号自动生成  1：手动录入
      is_docNum: null,
      // 表名称
      tbName: this.subData.tableList[0].tbName,
      // 表档案分类ID，用于查询档案数据
      typeId: this.subData.typeId,
      // 用于带入初始化独立文件全宗号值
      fullAnces: this.subData.fullAnces,
      // 是否基础字段，isCustom: 0：动态字段 1：案卷表基础字段，2：卷内表基础字段，3：独立表基础字段
      isCustom: "3",
      // 是否可见。0可见，1隐藏
      isView: "0",
      // 是否禁用。0正常，1禁用
      status: "0",
      // 判断提交类型。0：修改， 1：新增
      subType: null,

      /******************文件级********************/
      // 动态字段，显示
      tableHeaderView: [],
      // 动态字段，新增，修改
      tableHeader: [],
      // 批量上传的档案号参数
      fileNumMult: null,
      // 批量上传文件路径
      filePath: null,
      // 选中数组
      ids: [],
      // 总条数
      totalFile: 0,
      // 文件管理表格数据
      fileList: [],
      // 弹出层标题
      titleFile: "",
      // 是否显示弹出层
      openFile: false,
      // 是否显示批量上传弹出层
      openMult: false,
      // 查询参数
      queryParamsFile: {
        pageNum: this.pageNum,
        pageSize: this.pageSize
      },
      // 高级查询参数
      heightFile: {
        // 是否显示弹出层
        open: false,
        // 弹出层标题
        title: ""
      },
      // 归档选项
      heightOptionFinish: [
        {
          label: "未申请",
          value: "0"
        },
        {
          label: "申请中",
          value: "1"
        },
        {
          label: "审核通过",
          value: "2"
        },
        {
          label: "审核拒绝",
          value: "3"
        }
      ],
      // 表单参数
      form: {
        fullAnces: this.fullAnces
      },
      // 表单校验
      /* rulesFile: {
        typeId: [
          { required: true, message: "档案分类ID不能为空", trigger: "change" }
        ],
        fileTitle: [
          { required: true, message: "文件题名不能为空", trigger: "blur" }
        ],
        fullAnces: [
          { required: true, message: "全宗号不能为空", trigger: "blur" }
        ],
        year: [
          { required: true, message: "年度不能为空", trigger: "blur" }
        ],
        sequeNum: [
          { required: true, message: "顺序号不能为空", trigger: "blur" }
        ],
        storeTime: [
          { required: true, message: "保存期限不能为空", trigger: "blur" }
        ],
        docNum: [
          { required: true, message: "档号不能为空", trigger: "blur" }
        ],
        categoryNo: [
          { required: true, message: "分类号不能为空", trigger: "blur" }
        ]
      }, */
      // 文件导入参数
      uploadFile: {
        // 是否显示弹出层
        open: false,
        // 弹出层标题
        title: "",
        // 是否禁用上传
        isUploading: false,
        // 是否更新已经存在的用户数据
        updateSupport: 0,
        // 设置上传的请求头部
        headers: { Authorization: "Bearer " + getToken() },
        // 上传的地址
        url: process.env.VUE_APP_BASE_API + "/system/RecordManage/import",
        // 上传参数
        data: {}
      }
    };
  },
  created() {
    // 初始化文件列表
    this.initListFile();
    // 获取表头
    this.getTbHeader();
    this.getTbHeaderView();
    // 判断是否超级管理员或管理员
    this.getIsAdmin().then(res => {
      this.isAdmin = res;
    })
    // 判断是否开启档号自动生成
    this.getConfigKey("is_docNum").then(response => {
      this.is_docNum = response.msg;
    });
  },
  // 监听树形菜单分类id值变化
  watch: {
    subData: {
      handler(newData) {
        this.tbName = newData.tableList[0].tbName;
        this.typeId = newData.typeId;
        this.fullAnces = newData.fullAnces; // 初始化全宗号
        this.pageNum = 1; //从第一页开始查询
        this.initListFile();
        this.getTbHeader();
        this.getTbHeaderView();
      },
      deep: true
    }
  },
  methods: {
    // 改变size触发
    handleSizeChange(val) {
      this.pageSize = val;
      this.getListFile();
    },
    // 前往触发
    handleCurrentChange(val) {
      this.pageNum = val;
      this.getListFile();
    },
    // 格式化时间
    dateFormat(row, column, cellValue, index) {
      const daterc = row[column.property];
      if (daterc != null) {
        const timeFormat = this.dayjs(daterc).format("YYYY-MM-DD HH:mm:ss");
        return timeFormat;
      }
    },
    /*******************************文件级*************************/
    // 字段分组，4个属性一行
    propGroup(items, i) {
      let arryy = [];
      let oldarr = items;
      for (let y = i; y < oldarr.length; y++) {
        if (arryy.length < 4) {
          arryy.push(items[y]);
        } else {
          break;
        }
      }
      return arryy;
    },
    /** 卷内文件目录打印 */
    handlePrintMenu() {
      let dataList = [];
      this.fileList.forEach((element, index) => {
        let temp = {};
        temp.sequenceNum = index + 1;
        temp.fileNo = element.fileNo;
        temp.docTitle = element.docTitle;
        temp.filePath = element.filePath;
        temp.pageCounts = element.pageCounts;
        temp.pageNo = element.pageNo;
        temp.remark = element.remark;
        dataList.push(temp);
      });
      this.download(
        "/system/jasper/menu/",
        {
          archivesId: 0, //TODO
          dataList: dataList
        },
        `卷内文件目录_${new Date().getTime()}.pdf`,
        "pdf",
        "application/json"
      );
    },
    // 文件路径处理
    getFilePath(filePaths) {
      var arrayPath = filePaths.split(",");
      for (let i in arrayPath) {
        arrayPath[i] = this.baseUrl + arrayPath[i];
      }
      return arrayPath;
    },
    // 获取文件名称
    getFileName(name) {
      if (name.lastIndexOf("/") > -1) {
        return name.slice(name.lastIndexOf("/") + 1).toLowerCase();
      } else {
        return "";
      }
    },
    // 打印图片
    printImage(imgPaths) {
      var arrayPath = imgPaths.split(",");
      for (let i in arrayPath) {
        arrayPath[i] = this.baseUrl + arrayPath[i];
      }
      print({
        printable: arrayPath,
        type: "image",
        imageStyle: "width:100%;margin-bottom:20px;"
      });
    },
    // 初始文件列表
    initListFile() {
      this.queryParamsFile.pageNum = this.pageNum;
      this.queryParamsFile.pageSize = this.pageSize;
      this.queryParamsFile.tbName = this.tbName;
      this.queryParamsFile.typeId = this.typeId;
      listFileA(this.queryParamsFile).then(response => {
        this.fileList = response.data.list;
        this.totalFile = response.data.total;
      });
      this.resetQueryFile(); // 重置参数
    },
    // 获取展示表头,
    getTbHeaderView() {
      listProp({
        tableId: this.subData.tableList[0].id,
        isCustom: this.isCustom,
        isView: this.isView,
        status: this.status
      }).then(response => {
        this.tableHeaderView = response.rows;
      });
    },
    // 获取新增修改表头,
    getTbHeader() {
      listProp({
        tableId: this.subData.tableList[0].id,
        status: this.status
      }).then(response => {
        this.tableHeader = response.rows;
      });
    },
    /** 查询文件管理列表 */
    getListFile() {
      this.queryParamsFile.pageNum = this.pageNum;
      this.queryParamsFile.pageSize = this.pageSize;
      this.queryParamsFile.tbName = this.tbName;
      this.queryParamsFile.typeId = this.typeId;
      listFileA(this.queryParamsFile).then(response => {
        this.fileList = response.data.list;
        this.totalFile = response.data.total;
      });
      this.resetQueryFile(); // 重置参数
    },
    // 取消按钮
    cancelFile() {
      this.openMult = false; // 关闭批量上传弹窗
      this.openFile = false;
      this.resetFile();
    },
    // 表单重置
    resetFile() {
      this.form = {
        fullAnces: this.fullAnces
      };
      this.resetForm("form");
    },
    /** 重置查询参数 */
    resetQueryFile() {
      this.queryParamsFile = {};
    },
    // 多选框选中数据
    handleSelectionChangeFile(selection) {
      this.ids = selection.map(item => item.id);
      this.single = selection.length !== 1;
      this.multiple = !selection.length;
    },
    /** 新增按钮操作 */
    handleAddFile() {
      this.resetFile();
      this.openFile = true;
      this.titleFile = "添加文件管理";
      this.subType = 1;
    },
    /** 修改按钮操作 */
    handleUpdateFile(row) {
      this.resetFile();
      const id = row.id || this.ids;
      getFileA(id, { tbName: this.tbName }).then(response => {
        this.form = response.data;
        this.openFile = true;
        this.titleFile = "修改文件管理";
        this.subType = 0;
      });
    },
    /** 卷内包导出按钮操作 */
    anjuanbaoExport(row) {
      this.queryParamsFile.tbName = this.tbName; // 用于查询文件
      this.queryParamsFile.tbType = this.subData.tableList[0].tbType; // 用于查询文件
      this.queryParamsFile.tableId = this.subData.tableList[0].id; // 用于导出表头
      this.queryParamsFile.isCustom = this.isCustom; //独立表基础字段
      this.queryParamsFile.status = this.status; //正常状态
      this.download(
        "system/RecordManage/anJuanBaoExport/" + row.id,
        {
          ...this.queryParamsFile
        },
        `卷内包_${new Date().getTime()}.zip`
      );
    },
    /** 提交按钮 */
    submitFormFile() {
      this.$refs["form"].validate(valid => {
        if (valid) {
          this.form.typeId = this.typeId;
          this.form.tbName = this.tbName;
          if (this.subType == 0) {
            // subType: 0 修改
            updateFileA(this.form).then(response => {
              this.$modal.msgSuccess("修改成功");
              this.subType = null; // 重置判断状态
              this.openFile = false;
              this.getListFile();
            });
          } else if (this.subType == 1) {
            // subType: 1 新增
            this.form.tbType = "3"; //表类型。1：案卷管理表，2：卷内文件表，3：独立文件表
            addFileA(this.form).then(response => {
              this.$modal.msgSuccess("新增成功");
              this.subType = null; // 重置判断状态
              this.openFile = false;
              this.getListFile();
            });
          } else {
            this.$modal.msgError("请选择提交类型");
          }
        }
      });
    },
    /** 删除按钮操作 */
    handleDeleteFile(row) {
      let that = this;
      const ids = row.id || this.ids;
      this.$modal
        .confirm('是否确认删除文件管理编号为"' + ids + '"的数据项？')
        .then(function() {
          return delFileA(ids, { tbName: that.tbName });
        })
        .then(() => {
          this.getListFile();
          this.$modal.msgSuccess("删除成功");
        })
        .catch(() => {});
    },
    // 批量文件上传按钮
    handleMultipleFile() {
      this.openMult = true;
      this.titleFile = "批量文件上传";
    },
    // 批量上传提交
    submitFormFileMult() {
      // filePath文件路径 typeId子分类id, 注：批量上传以年份为单位，通过typeId控制
      multFile({
        filePath: this.filePath,
        tbName: this.tbName,
        typeId: this.typeId,
        tbType: "3"
      }).then(response => {
        this.$alert(
          "<div style='overflow: auto;overflow-x: hidden;max-height: 70vh;padding: 10px 20px 0;'>" +
            response.msg +
            "</div>",
          "导入结果",
          { dangerouslyUseHTMLString: true }
        );
        this.openMult = false; // 关闭弹窗
        this.getListFile();
        this.filePath = null;
      });
    },
    /** 高级查询按钮操作 */
    handleHeighFile() {
      this.heightFile.title = "文件高级查询";
      this.heightFile.open = true;
    },
    /** 高级查询 */
    getHeightFile() {
      this.queryParamsFile[this.heightParam] = this.heightValue;
      this.pageNum = 1; // 第一页开始查询
      this.getListFile();
      this.heightValue = null;
      this.heightParam = null;
      this.heightFile.open = false;
    },
    /** 导出按钮操作 */
    handleExportFile() {
      this.queryParamsFile.typeId = this.typeId; // 用于查询数据，二级菜单id
      this.queryParamsFile.tbName = this.tbName; // 用于查询数据
      this.queryParamsFile.tableId = this.subData.tableList[0].id; // 用于导出表头
      this.queryParamsFile.isCustom = this.isCustom; //独立表基础字段
      this.queryParamsFile.status = this.status; //正常状态
      this.download(
        "system/RecordManage/export",
        {
          ...this.queryParamsFile
        },
        `file_${new Date().getTime()}.xlsx`
      );
    },
    /** 导入按钮操作 */
    handleImportFile() {
      this.uploadFile.title = "文件导入";
      this.uploadFile.open = true;
      this.uploadFile.data = {
        tbName: this.tbName,
        tableId: this.subData.tableList[0].id,
        isCustom: this.isCustom,
        tbType: "3"
      };
    },
    /** 下载模板操作 */
    importTemplateFile() {
      this.queryParamsFile.tableId = this.subData.tableList[0].id; // 用于导出表头
      this.queryParamsFile.isCustom = this.isCustom; //独立表基础字段
      this.queryParamsFile.status = this.status; //正常状态
      this.download(
        "system/RecordManage/importTemplate",
        {
          ...this.queryParamsFile
        },
        `file_template_${new Date().getTime()}.xlsx`
      );
    },
    // 文件上传中处理
    handleFileUploadProgressFile(event, file, fileList) {
      this.uploadFile.isUploading = true;
    },
    // 文件上传成功处理
    handleFileSuccessFile(response, file, fileList) {
      this.uploadFile.open = false;
      this.uploadFile.isUploading = false;
      this.$refs.uploadFile.clearFiles();
      this.$alert(
        "<div style='overflow: auto;overflow-x: hidden;max-height: 70vh;padding: 10px 20px 0;'>" +
          response.msg +
          "</div>",
        "导入结果",
        { dangerouslyUseHTMLString: true }
      );
      this.getListFile();
    },
    // 提交上传文件
    submitFileFormFile() {
      this.$refs.uploadFile.submit();
    },
    // 归档申请按钮
    handleApply() {
      let that = this;
      const ids = this.ids;
      this.$modal
        .confirm('是否确认申请卷内归档编号为"' + ids + '"的数据项？')
        .then(function() {
          return updateApply(ids, { tbName: that.tbName, tbType: "3" });
        })
        .then(() => {
          this.getListFile();
          this.$modal.msgSuccess("申请成功");
        })
        .catch(() => {});
    },
    // 归档审批通过按钮
    handleApprove() {
      let that = this;
      const ids = this.ids;
      this.$modal
        .confirm('是否确认审批通过卷内归档编号为"' + ids + '"的数据项？')
        .then(function() {
          return updateApprove(ids, { tbName: that.tbName, tbType: "3" });
        })
        .then(() => {
          this.getListFile();
          this.$modal.msgSuccess("审批成功");
        })
        .catch(() => {});
    },
    // 归档审批拒绝按钮
    handleReject() {
      let that = this;
      const ids = this.ids;
      this.$modal
        .confirm('是否确认审批拒绝卷内归档编号为"' + ids + '"的数据项？')
        .then(function() {
          return updateReject(ids, { tbName: that.tbName, tbType: "3" });
        })
        .then(() => {
          this.getListFile();
          this.$modal.msgSuccess("审批成功");
        })
        .catch(() => {});
    },
    // 更多操作触发
    handleCommandFile(command, row) {
      switch (command) {
        case "handleDeleteFile":
          this.handleDeleteFile(row);
          break;
        case "anjuanbaoExport":
          this.anjuanbaoExport(row);
          break;
        default:
          break;
      }
    }
  }
};
</script>

<style>
</style>